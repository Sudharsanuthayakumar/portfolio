import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const SECTION_PRESETS = {
  hero: { scale: 1.0, nodeOpacity: 0.16, lineOpacity: 0.12, speed: 1.0 },
  about: { scale: 1.0, nodeOpacity: 0.12, lineOpacity: 0.12, speed: 0.7 },
  skills: { scale: 1.0, nodeOpacity: 0.22, lineOpacity: 0.18, speed: 0.9 },
  projects: { scale: 1.04, nodeOpacity: 0.18, lineOpacity: 0.12, speed: 1.05 },
  experience: { scale: 1.0, nodeOpacity: 0.10, lineOpacity: 0.12, speed: 0.6 },
  education: { scale: 1.0, nodeOpacity: 0.12, lineOpacity: 0.12, speed: 0.7 },
  resume: { scale: 1.0, nodeOpacity: 0.08, lineOpacity: 0.05, speed: 0.5 },
  contact: { scale: 1.0, nodeOpacity: 0.14, lineOpacity: 0.12, speed: 0.8 },
};

const disposeMaterial = (material) => {
  if (!material) return;
  if (Array.isArray(material)) {
    material.forEach((mat) => mat?.dispose?.());
  } else {
    material.dispose?.();
  }
};

const disposeGeometry = (geometry) => {
  geometry?.dispose?.();
};

const ThreeBackground = ({ activeSection = 'hero', variant }) => {
  const mountRef = useRef(null);
  const currentVariant = variant || activeSection;
  const sectionRef = useRef(currentVariant);

  // Keep section ref synced for smooth frame-by-frame lerping without restarting the scene
  useEffect(() => {
    sectionRef.current = variant || activeSection;
  }, [activeSection, variant]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    let disposed = false;
    let isVisible = !document.hidden;
    let isContextLost = false;
    let animationFrameId = null;

    const motionMediaQuery =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;
    let prefersReducedMotion = Boolean(motionMediaQuery?.matches);

    const getIsMobile = () => window.innerWidth < 768;
    let isMobile = getIsMobile();

    let renderer = null;
    let canvasElement = null;
    let scene = null;
    let camera = null;

    // Track all disposable GPU resources so partial-init failures are cleaned up too
    const geometries = [];
    const materials = [];
    const trackGeometry = (geo) => {
      if (geo) geometries.push(geo);
      return geo;
    };
    const trackMaterial = (mat) => {
      if (mat) materials.push(mat);
      return mat;
    };

    // Motion & timing state (no THREE.Clock deprecation or unbounded tab-switch jumps)
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let lastFrameTime = performance.now();
    let elapsedTime = 0;
    let phase = 0;

    let currentScale = 1.0;
    let currentNodeOpacity = 0.16;
    let currentLineOpacity = 0.12;
    let currentSpeed = 1.0;

    // Animated scene references (declared outside try for handlers & cleanup)
    let mainGroup = null;
    let torusGroup = null;
    let torus1 = null;
    let torus2 = null;
    let torus3 = null;
    let node1 = null;
    let node2 = null;
    let node3 = null;
    let node4 = null;
    let particleSystem = null;
    let nodeMat = null;
    let lineMat = null;

    const renderOnce = () => {
      if (disposed || isContextLost || !renderer || !scene || !camera) return;
      try {
        renderer.render(scene, camera);
      } catch (renderErr) {
        console.warn('Three.js render error, pausing animation loop:', renderErr);
        stopLoop();
      }
    };

    const stopLoop = () => {
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    };

    const animate = (now) => {
      // Clear current ID first so stop/restart guards remain accurate
      animationFrameId = null;

      if (disposed || !isVisible || isContextLost || prefersReducedMotion) {
        return;
      }

      // Clamp delta to avoid sudden jumps after throttling or tab switches
      const rawDt = (now - lastFrameTime) * 0.001;
      lastFrameTime = now;
      const dt = Math.min(Math.max(rawDt, 0), 0.1);

      const preset = SECTION_PRESETS[sectionRef.current] || SECTION_PRESETS.hero;

      currentScale += (preset.scale - currentScale) * 0.03;
      currentNodeOpacity += (preset.nodeOpacity - currentNodeOpacity) * 0.03;
      currentLineOpacity += (preset.lineOpacity - currentLineOpacity) * 0.03;
      currentSpeed += (preset.speed - currentSpeed) * 0.03;

      elapsedTime += dt;
      phase += dt * currentSpeed;

      if (torusGroup) {
        torusGroup.scale.setScalar(currentScale);
      }
      if (nodeMat) nodeMat.opacity = currentNodeOpacity;
      if (lineMat) lineMat.opacity = currentLineOpacity;

      mouseX += (targetMouseX - mouseX) * 0.04;
      mouseY += (targetMouseY - mouseY) * 0.04;

      if (torus1) torus1.rotation.z = phase * 0.03;
      if (torus2) torus2.rotation.z = -phase * 0.04;
      if (torus3) torus3.rotation.y = phase * 0.015;

      if (node1) {
        node1.rotation.x = phase * 0.12;
        node1.rotation.y = phase * 0.16;
        node1.position.y = 4.5 + Math.sin(elapsedTime * 0.6) * 0.3;
      }

      if (node2) {
        node2.rotation.x = -phase * 0.1;
        node2.rotation.z = phase * 0.14;
        node2.position.y = -3.5 + Math.cos(elapsedTime * 0.5) * 0.35;
      }

      if (node3) node3.rotation.y = phase * 0.2;
      if (node4) node4.rotation.x = phase * 0.08;

      if (particleSystem) {
        particleSystem.rotation.y = phase * 0.015;
        particleSystem.position.y = Math.sin(elapsedTime * 0.2) * 0.4;
      }

      if (mainGroup) {
        mainGroup.rotation.y = mouseX * 0.12 + phase * 0.01;
        mainGroup.rotation.x = mouseY * 0.1;
      }

      renderOnce();

      if (!disposed && isVisible && !isContextLost && !prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(animate);
      }
    };

    const startLoop = () => {
      if (
        disposed ||
        !isVisible ||
        isContextLost ||
        prefersReducedMotion ||
        animationFrameId !== null ||
        !renderer ||
        !scene ||
        !camera
      ) {
        return;
      }
      lastFrameTime = performance.now();
      animationFrameId = window.requestAnimationFrame(animate);
    };

    // Event handlers declared outside try so cleanup always removes them
    let mouseListenerAttached = false;

    const handleMouseMove = (event) => {
      if (disposed || prefersReducedMotion || !isVisible || isContextLost || isMobile) return;
      const width = window.innerWidth || 1;
      const height = window.innerHeight || 1;
      targetMouseX = (event.clientX / width - 0.5) * 1.5;
      targetMouseY = (event.clientY / height - 0.5) * 1.5;
    };

    const syncMouseListener = () => {
      const shouldListen = !prefersReducedMotion && !isMobile;
      if (shouldListen && !mouseListenerAttached) {
        window.addEventListener('mousemove', handleMouseMove, { passive: true });
        mouseListenerAttached = true;
      } else if (!shouldListen && mouseListenerAttached) {
        window.removeEventListener('mousemove', handleMouseMove);
        mouseListenerAttached = false;
        targetMouseX = 0;
        targetMouseY = 0;
      }
    };

    const handleResize = () => {
      if (disposed || !renderer || !camera) return;
      const width = window.innerWidth;
      const height = window.innerHeight;
      if (width <= 0 || height <= 0) return;

      isMobile = getIsMobile();
      syncMouseListener();

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5));
      renderer.setSize(width, height);

      if (isVisible && (prefersReducedMotion || animationFrameId === null)) {
        renderOnce();
      }
    };

    const handleVisibilityChange = () => {
      isVisible = !document.hidden;
      if (!isVisible) {
        stopLoop();
      } else if (!prefersReducedMotion && !isContextLost) {
        startLoop();
      }
    };

    const handleReducedMotionChange = (event) => {
      prefersReducedMotion = Boolean(event.matches);
      syncMouseListener();
      if (prefersReducedMotion) {
        stopLoop();
        mouseX = 0;
        mouseY = 0;
        targetMouseX = 0;
        targetMouseY = 0;
        if (mainGroup) {
          mainGroup.rotation.x = 0;
          mainGroup.rotation.y = 0;
        }
        renderOnce();
      } else if (isVisible && !isContextLost) {
        startLoop();
      }
    };

    const handleContextLost = (event) => {
      event.preventDefault();
      isContextLost = true;
      stopLoop();
    };

    const handleContextRestored = () => {
      isContextLost = false;
      if (prefersReducedMotion) {
        renderOnce();
      } else if (isVisible) {
        startLoop();
      }
    };

    let motionListenerAttached = false;
    let windowListenersAttached = false;
    let contextListenersAttached = false;

    const cleanup = () => {
      if (disposed) return;
      disposed = true;

      stopLoop();

      if (mouseListenerAttached) {
        window.removeEventListener('mousemove', handleMouseMove);
        mouseListenerAttached = false;
      }

      if (windowListenersAttached) {
        window.removeEventListener('resize', handleResize);
        document.removeEventListener('visibilitychange', handleVisibilityChange);
        windowListenersAttached = false;
      }

      if (motionListenerAttached && motionMediaQuery) {
        if (typeof motionMediaQuery.removeEventListener === 'function') {
          motionMediaQuery.removeEventListener('change', handleReducedMotionChange);
        } else if (typeof motionMediaQuery.removeListener === 'function') {
          motionMediaQuery.removeListener(handleReducedMotionChange);
        }
        motionListenerAttached = false;
      }

      if (contextListenersAttached && canvasElement) {
        canvasElement.removeEventListener('webglcontextlost', handleContextLost);
        canvasElement.removeEventListener('webglcontextrestored', handleContextRestored);
        contextListenersAttached = false;
      }

      geometries.forEach(disposeGeometry);
      geometries.length = 0;

      materials.forEach(disposeMaterial);
      materials.length = 0;

      if (scene) {
        scene.clear();
        scene = null;
      }

      if (canvasElement && canvasElement.parentNode === container) {
        container.removeChild(canvasElement);
      }
      canvasElement = null;

      if (renderer) {
        try {
          renderer.dispose();
        } catch {
          // Safe guard if context was already torn down by the browser
        }
        renderer = null;
      }

      camera = null;
    };

    try {
      const initWidth = Math.max(window.innerWidth, 1);
      const initHeight = Math.max(window.innerHeight, 1);

      // 1. Scene & Camera Setup
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(55, initWidth / initHeight, 0.1, 1000);
      camera.position.set(0, 0, 18);

      // 2. WebGL Renderer with graceful fallback
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isMobile,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5));
      renderer.setSize(initWidth, initHeight);
      renderer.setClearColor(0x000000, 0); // Transparent background

      canvasElement = renderer.domElement;
      canvasElement.style.display = 'block';
      container.appendChild(canvasElement);

      // Handle WebGL context loss & restoration cleanly
      canvasElement.addEventListener('webglcontextlost', handleContextLost, false);
      canvasElement.addEventListener('webglcontextrestored', handleContextRestored, false);
      contextListenersAttached = true;

      // 3. Ambient & Directional Lights
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.95);
      scene.add(ambientLight);

      const dirLight1 = new THREE.DirectionalLight(0x1E40AF, 1.8);
      dirLight1.position.set(12, 20, 15);
      scene.add(dirLight1);

      const dirLight2 = new THREE.DirectionalLight(0x3B82F6, 1.2);
      dirLight2.position.set(-15, -10, 10);
      scene.add(dirLight2);

      // Main Group holding multi-depth 3D scene elements
      mainGroup = new THREE.Group();
      scene.add(mainGroup);

      // 4. Procedural 3D Objects Setup
      // LAYER 1: Glassy Metallic Orbital Rings
      torusGroup = new THREE.Group();

      const torusMat1 = trackMaterial(
        new THREE.MeshStandardMaterial({
          color: 0x1E40AF,
          roughness: 0.25,
          metalness: 0.75,
          transparent: true,
          opacity: 0.22,
          wireframe: false,
        })
      );

      const torusGeo1 = trackGeometry(new THREE.TorusGeometry(6.8, 0.035, 12, 80));
      torus1 = new THREE.Mesh(torusGeo1, torusMat1);
      torus1.rotation.x = Math.PI / 3;
      torus1.rotation.y = Math.PI / 6;
      torusGroup.add(torus1);

      const torusGeo2 = trackGeometry(new THREE.TorusGeometry(4.5, 0.045, 12, 70));
      torus2 = new THREE.Mesh(torusGeo2, torusMat1);
      torus2.rotation.x = -Math.PI / 4;
      torus2.rotation.y = Math.PI / 4;
      torusGroup.add(torus2);

      const torusGeo3 = trackGeometry(new THREE.TorusGeometry(9.2, 0.025, 12, 80));
      torus3 = new THREE.Mesh(torusGeo3, torusMat1);
      torus3.rotation.x = Math.PI / 2.5;
      torusGroup.add(torus3);

      mainGroup.add(torusGroup);

      // LAYER 2: Abstract Geometric Wireframe Nodes
      const nodeGroup = new THREE.Group();
      nodeMat = trackMaterial(
        new THREE.MeshStandardMaterial({
          color: 0x2563EB,
          wireframe: true,
          transparent: true,
          opacity: 0.16,
        })
      );

      const geom1 = trackGeometry(new THREE.IcosahedronGeometry(1.4, 1));
      node1 = new THREE.Mesh(geom1, nodeMat);
      node1.position.set(-8.5, 4.5, -2);
      nodeGroup.add(node1);

      const geom2 = trackGeometry(new THREE.OctahedronGeometry(1.8, 0));
      node2 = new THREE.Mesh(geom2, nodeMat);
      node2.position.set(9.0, -3.5, -4);
      nodeGroup.add(node2);

      const geom3 = trackGeometry(new THREE.IcosahedronGeometry(1.0, 0));
      node3 = new THREE.Mesh(geom3, nodeMat);
      node3.position.set(7.5, 6.0, -1);
      nodeGroup.add(node3);

      const geom4 = trackGeometry(new THREE.OctahedronGeometry(1.2, 1));
      node4 = new THREE.Mesh(geom4, nodeMat);
      node4.position.set(-7.0, -5.5, -3);
      nodeGroup.add(node4);

      mainGroup.add(nodeGroup);

      // LAYER 3: Ambient Micro-Particle Stream
      const particleCount = isMobile ? 40 : 100;
      const particleGeo = trackGeometry(new THREE.BufferGeometry());
      const particlePositions = new Float32Array(particleCount * 3);

      for (let i = 0; i < particleCount; i++) {
        particlePositions[i * 3] = (Math.random() - 0.5) * 32;
        particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 32;
        particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 18;
      }

      particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

      const particleMat = trackMaterial(
        new THREE.PointsMaterial({
          color: 0x3B82F6,
          size: isMobile ? 0.07 : 0.09,
          transparent: true,
          opacity: 0.32,
          blending: THREE.AdditiveBlending,
        })
      );

      particleSystem = new THREE.Points(particleGeo, particleMat);
      mainGroup.add(particleSystem);

      // Constellation Network Lines (Data Links - desktop only for mobile performance)
      if (!isMobile) {
        const lineNodeCount = 20;
        const lineNodePositions = [];
        for (let i = 0; i < lineNodeCount; i++) {
          lineNodePositions.push(
            new THREE.Vector3(
              (Math.random() - 0.5) * 26,
              (Math.random() - 0.5) * 26,
              (Math.random() - 0.5) * 10
            )
          );
        }

        const lineGeo = trackGeometry(new THREE.BufferGeometry());
        const linePosArray = [];

        for (let i = 0; i < lineNodeCount; i++) {
          for (let j = i + 1; j < lineNodeCount; j++) {
            const dist = lineNodePositions[i].distanceTo(lineNodePositions[j]);
            if (dist < 7.0) {
              linePosArray.push(
                lineNodePositions[i].x,
                lineNodePositions[i].y,
                lineNodePositions[i].z,
                lineNodePositions[j].x,
                lineNodePositions[j].y,
                lineNodePositions[j].z
              );
            }
          }
        }

        lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePosArray, 3));
        lineMat = trackMaterial(
          new THREE.LineBasicMaterial({
            color: 0x93C5FD,
            transparent: true,
            opacity: 0.12,
          })
        );

        const lineSegments = new THREE.LineSegments(lineGeo, lineMat);
        mainGroup.add(lineSegments);
      }

      // Spatial Data Grid Matrix
      const gridHelper = new THREE.GridHelper(36, 24, 0x1E40AF, 0xE2E8F0);
      gridHelper.position.set(0, -12, -8);
      gridHelper.rotation.x = Math.PI / 6;
      if (gridHelper.geometry) trackGeometry(gridHelper.geometry);
      if (gridHelper.material) {
        trackMaterial(gridHelper.material);
        const gridMats = Array.isArray(gridHelper.material)
          ? gridHelper.material
          : [gridHelper.material];
        gridMats.forEach((mat) => {
          mat.transparent = true;
          mat.opacity = 0.06;
        });
      }
      mainGroup.add(gridHelper);

      // 5. Register Listeners (including live reduced-motion toggle support)
      syncMouseListener();
      window.addEventListener('resize', handleResize, { passive: true });
      document.addEventListener('visibilitychange', handleVisibilityChange);
      windowListenersAttached = true;

      if (motionMediaQuery) {
        if (typeof motionMediaQuery.addEventListener === 'function') {
          motionMediaQuery.addEventListener('change', handleReducedMotionChange);
        } else if (typeof motionMediaQuery.addListener === 'function') {
          motionMediaQuery.addListener(handleReducedMotionChange);
        }
        motionListenerAttached = true;
      }

      // 6. Start rendering (single static frame for reduced motion, loop otherwise)
      if (prefersReducedMotion) {
        renderOnce();
      } else if (isVisible) {
        startLoop();
      }
    } catch (err) {
      console.warn(
        'WebGL Three.js background failed to initialize, continuing with clean static background:',
        err
      );
      cleanup();
    }

    return cleanup;
  }, []);

  return (
    <div
      ref={mountRef}
      className="three-bg-container"
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 0,
        opacity: 0.65,
        overflow: 'hidden',
      }}
    />
  );
};

export const Professional3DBackground = React.memo((props) => <ThreeBackground {...props} />);

export default React.memo(ThreeBackground);
