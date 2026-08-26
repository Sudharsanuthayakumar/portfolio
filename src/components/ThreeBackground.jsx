import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const ThreeBackground = ({ activeSection = 'hero', variant }) => {
  const mountRef = useRef(null);
  const currentVariant = variant || activeSection;
  const sectionRef = useRef(currentVariant);

  // Keep section ref synced for smooth animation frame updates
  useEffect(() => {
    sectionRef.current = variant || activeSection;
  }, [activeSection, variant]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Check accessibility prefers-reduced-motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    let animationFrameId;
    let renderer, scene, camera;
    let torusGeo1, torusGeo2, torusGeo3, torusMat1, nodeMat, particleGeo, particleMat, lineMat, lineGeo;
    let geom1, geom2, geom3, geom4;
    let isVisible = true;

    try {
      // 1. Scene & Camera Setup
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(
        55,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
      );
      camera.position.set(0, 0, 18);

      // 2. WebGL Renderer with graceful fallback
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isMobile,
        powerPreference: 'high-performance'
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5));
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setClearColor(0x000000, 0); // Transparent background
      container.appendChild(renderer.domElement);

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
      const mainGroup = new THREE.Group();
      scene.add(mainGroup);

      // 4. Procedural 3D Objects Setup
      // LAYER 1: Glassy Metallic Orbital Rings
      const torusGroup = new THREE.Group();

      torusMat1 = new THREE.MeshStandardMaterial({
        color: 0x1E40AF,
        roughness: 0.25,
        metalness: 0.75,
        transparent: true,
        opacity: 0.22,
        wireframe: false
      });

      torusGeo1 = new THREE.TorusGeometry(6.8, 0.035, 12, 80);
      const torus1 = new THREE.Mesh(torusGeo1, torusMat1);
      torus1.rotation.x = Math.PI / 3;
      torus1.rotation.y = Math.PI / 6;
      torusGroup.add(torus1);

      torusGeo2 = new THREE.TorusGeometry(4.5, 0.045, 12, 70);
      const torus2 = new THREE.Mesh(torusGeo2, torusMat1);
      torus2.rotation.x = -Math.PI / 4;
      torus2.rotation.y = Math.PI / 4;
      torusGroup.add(torus2);

      torusGeo3 = new THREE.TorusGeometry(9.2, 0.025, 12, 80);
      const torus3 = new THREE.Mesh(torusGeo3, torusMat1);
      torus3.rotation.x = Math.PI / 2.5;
      torusGroup.add(torus3);

      mainGroup.add(torusGroup);

      // LAYER 2: Abstract Geometric Wireframe Nodes
      const nodeGroup = new THREE.Group();
      nodeMat = new THREE.MeshStandardMaterial({
        color: 0x2563EB,
        wireframe: true,
        transparent: true,
        opacity: 0.16
      });

      geom1 = new THREE.IcosahedronGeometry(1.4, 1);
      const node1 = new THREE.Mesh(geom1, nodeMat);
      node1.position.set(-8.5, 4.5, -2);
      nodeGroup.add(node1);

      geom2 = new THREE.OctahedronGeometry(1.8, 0);
      const node2 = new THREE.Mesh(geom2, nodeMat);
      node2.position.set(9.0, -3.5, -4);
      nodeGroup.add(node2);

      geom3 = new THREE.IcosahedronGeometry(1.0, 0);
      const node3 = new THREE.Mesh(geom3, nodeMat);
      node3.position.set(7.5, 6.0, -1);
      nodeGroup.add(node3);

      geom4 = new THREE.OctahedronGeometry(1.2, 1);
      const node4 = new THREE.Mesh(geom4, nodeMat);
      node4.position.set(-7.0, -5.5, -3);
      nodeGroup.add(node4);

      mainGroup.add(nodeGroup);

      // LAYER 3: Ambient Micro-Particle Stream
      const particleCount = isMobile ? 40 : 100;
      particleGeo = new THREE.BufferGeometry();
      const particlePositions = new Float32Array(particleCount * 3);

      for (let i = 0; i < particleCount; i++) {
        particlePositions[i * 3] = (Math.random() - 0.5) * 32;
        particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 32;
        particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 18;
      }

      particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

      particleMat = new THREE.PointsMaterial({
        color: 0x3B82F6,
        size: isMobile ? 0.07 : 0.09,
        transparent: true,
        opacity: 0.32,
        blending: THREE.AdditiveBlending
      });

      const particleSystem = new THREE.Points(particleGeo, particleMat);
      mainGroup.add(particleSystem);

      // Constellation Network Lines (Data Links)
      let lineSegments;
      if (!isMobile) {
        const lineNodeCount = 20;
        const lineNodePositions = [];
        for (let i = 0; i < lineNodeCount; i++) {
          lineNodePositions.push(new THREE.Vector3(
            (Math.random() - 0.5) * 26,
            (Math.random() - 0.5) * 26,
            (Math.random() - 0.5) * 10
          ));
        }

        lineGeo = new THREE.BufferGeometry();
        const linePosArray = [];

        for (let i = 0; i < lineNodeCount; i++) {
          for (let j = i + 1; j < lineNodeCount; j++) {
            const dist = lineNodePositions[i].distanceTo(lineNodePositions[j]);
            if (dist < 7.0) {
              linePosArray.push(
                lineNodePositions[i].x, lineNodePositions[i].y, lineNodePositions[i].z,
                lineNodePositions[j].x, lineNodePositions[j].y, lineNodePositions[j].z
              );
            }
          }
        }

        lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePosArray, 3));
        lineMat = new THREE.LineBasicMaterial({
          color: 0x93C5FD,
          transparent: true,
          opacity: 0.12
        });

        lineSegments = new THREE.LineSegments(lineGeo, lineMat);
        mainGroup.add(lineSegments);
      }

      // Spatial Data Grid Matrix
      const gridHelper = new THREE.GridHelper(36, 24, 0x1E40AF, 0xE2E8F0);
      gridHelper.position.set(0, -12, -8);
      gridHelper.rotation.x = Math.PI / 6;
      if (gridHelper.material) {
        gridHelper.material.transparent = true;
        gridHelper.material.opacity = 0.06;
      }
      mainGroup.add(gridHelper);

      // 5. Interactivity & Motion State
      let mouseX = 0;
      let mouseY = 0;
      let targetMouseX = 0;
      let targetMouseY = 0;

      const handleMouseMove = (event) => {
        if (prefersReducedMotion) return;
        targetMouseX = (event.clientX / window.innerWidth - 0.5) * 1.5;
        targetMouseY = (event.clientY / window.innerHeight - 0.5) * 1.5;
      };

      const handleResize = () => {
        if (!renderer || !camera) return;
        const width = window.innerWidth;
        const height = window.innerHeight;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.25 : 1.5));
      };

      const handleVisibilityChange = () => {
        isVisible = !document.hidden;
      };

      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      window.addEventListener('resize', handleResize, { passive: true });
      document.addEventListener('visibilitychange', handleVisibilityChange);

      if (prefersReducedMotion) {
        renderer.render(scene, camera);
        return;
      }

      // 6. Section Atmosphere Dynamic Lerping
      let currentScale = 1;
      let currentNodeOpacity = 0.16;
      let currentLineOpacity = 0.12;

      const clock = new THREE.Clock();

      const animate = () => {
        if (!isVisible) {
          animationFrameId = requestAnimationFrame(animate);
          return;
        }

        const elapsedTime = clock.getElapsedTime();
        const section = sectionRef.current;

        let targetScale = 1.0;
        let targetNodeOpacity = 0.16;
        let targetLineOpacity = 0.12;
        let speedMultiplier = 1.0;

        if (section === 'about') {
          targetNodeOpacity = 0.12;
          speedMultiplier = 0.7;
        } else if (section === 'skills') {
          targetNodeOpacity = 0.22;
          targetLineOpacity = 0.18;
          speedMultiplier = 0.9;
        } else if (section === 'projects') {
          targetScale = 1.04;
          targetNodeOpacity = 0.18;
          speedMultiplier = 1.05;
        } else if (section === 'experience') {
          targetNodeOpacity = 0.10;
          speedMultiplier = 0.6;
        } else if (section === 'education') {
          targetNodeOpacity = 0.12;
          speedMultiplier = 0.7;
        } else if (section === 'resume') {
          targetNodeOpacity = 0.08;
          targetLineOpacity = 0.05;
          speedMultiplier = 0.5;
        } else if (section === 'contact') {
          targetNodeOpacity = 0.14;
          speedMultiplier = 0.8;
        }

        currentScale += (targetScale - currentScale) * 0.03;
        currentNodeOpacity += (targetNodeOpacity - currentNodeOpacity) * 0.03;
        currentLineOpacity += (targetLineOpacity - currentLineOpacity) * 0.03;

        torusGroup.scale.set(currentScale, currentScale, currentScale);
        if (nodeMat) nodeMat.opacity = currentNodeOpacity;
        if (lineMat) lineMat.opacity = currentLineOpacity;

        mouseX += (targetMouseX - mouseX) * 0.04;
        mouseY += (targetMouseY - mouseY) * 0.04;

        torus1.rotation.z = elapsedTime * 0.03 * speedMultiplier;
        torus2.rotation.z = -elapsedTime * 0.04 * speedMultiplier;
        torus3.rotation.y = elapsedTime * 0.015 * speedMultiplier;

        node1.rotation.x = elapsedTime * 0.12 * speedMultiplier;
        node1.rotation.y = elapsedTime * 0.16 * speedMultiplier;
        node1.position.y = 4.5 + Math.sin(elapsedTime * 0.6) * 0.3;

        node2.rotation.x = -elapsedTime * 0.1 * speedMultiplier;
        node2.rotation.z = elapsedTime * 0.14 * speedMultiplier;
        node2.position.y = -3.5 + Math.cos(elapsedTime * 0.5) * 0.35;

        node3.rotation.y = elapsedTime * 0.2 * speedMultiplier;
        node4.rotation.x = elapsedTime * 0.08 * speedMultiplier;

        // Efficient GPU-friendly particle drift via rotation/position (0 CPU buffer mutations)
        particleSystem.rotation.y = elapsedTime * 0.015 * speedMultiplier;
        particleSystem.position.y = Math.sin(elapsedTime * 0.2) * 0.4;

        // Smooth subtle parallax
        mainGroup.rotation.y = mouseX * 0.12 + elapsedTime * 0.01;
        mainGroup.rotation.x = mouseY * 0.1;

        renderer.render(scene, camera);
        animationFrameId = requestAnimationFrame(animate);
      };

      animate();

      return () => {
        if (animationFrameId) cancelAnimationFrame(animationFrameId);
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('resize', handleResize);
        document.removeEventListener('visibilitychange', handleVisibilityChange);

        if (torusGeo1) torusGeo1.dispose();
        if (torusGeo2) torusGeo2.dispose();
        if (torusGeo3) torusGeo3.dispose();
        if (torusMat1) torusMat1.dispose();
        if (nodeMat) nodeMat.dispose();
        if (geom1) geom1.dispose();
        if (geom2) geom2.dispose();
        if (geom3) geom3.dispose();
        if (geom4) geom4.dispose();
        if (particleGeo) particleGeo.dispose();
        if (particleMat) particleMat.dispose();
        if (lineGeo) lineGeo.dispose();
        if (lineMat) lineMat.dispose();
        if (gridHelper.geometry) gridHelper.geometry.dispose();

        if (container && renderer && renderer.domElement) {
          container.removeChild(renderer.domElement);
        }
        if (renderer) renderer.dispose();
      };
    } catch (err) {
      console.warn("WebGL Three.js background failed to initialize, continuing with clean static background:", err);
    }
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
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 0,
        opacity: 0.65,
        overflow: 'hidden'
      }}
    />
  );
};

export const Professional3DBackground = (props) => <ThreeBackground {...props} />;

export default ThreeBackground;
