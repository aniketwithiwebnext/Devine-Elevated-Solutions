import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function ThreeCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef<number>(0);
  const mouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth || 300;
    const height = container.clientHeight || 300;

    // 1. Create Scene
    const scene = new THREE.Scene();
    // Soft deep navy background matching brand colors
    scene.background = null; // transparent to overlay on gradient backgrounds

    // 2. Camera Setup
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 3, 10);

    // 3. Renderer Setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // 4. Create Material & Wireframe Mesh Groups (Blueprints / Structures)
    const architecturalGroup = new THREE.Group();
    scene.add(architecturalGroup);

    // Gold/Yellow glowing material matching business aesthetic
    const structureMaterial = new THREE.MeshBasicMaterial({
      color: 0xC9A227, // Gold
      wireframe: true,
      transparent: true,
      opacity: 0.8,
    });

    const navyMaterial = new THREE.MeshBasicMaterial({
      color: 0x0F2D52, // Navy
      wireframe: true,
      transparent: true,
      opacity: 0.3,
    });

    // Create a 3D composite representing an building/foundation
    // Base foundation block
    const baseGeometry = new THREE.BoxGeometry(4, 0.5, 4);
    const baseMesh = new THREE.Mesh(baseGeometry, navyMaterial);
    baseMesh.position.y = -1;
    architecturalGroup.add(baseMesh);

    // Columns
    const cylinderGeometry = new THREE.CylinderGeometry(0.08, 0.08, 2, 8);
    const columns: THREE.Mesh[] = [];
    const positions = [
      [-1.8, 0, -1.8],
      [1.8, 0, -1.8],
      [-1.8, 0, 1.8],
      [1.8, 0, 1.8],
    ];

    positions.forEach((pos) => {
      const col = new THREE.Mesh(cylinderGeometry, structureMaterial);
      col.position.set(pos[0], pos[1], pos[2]);
      architecturalGroup.add(col);
      columns.push(col);
    });

    // Mid layer plate
    const midGeometry = new THREE.BoxGeometry(3.8, 0.1, 3.8);
    const midMesh = new THREE.Mesh(midGeometry, structureMaterial);
    midMesh.position.y = 1;
    architecturalGroup.add(midMesh);

    // Roof Frame (Apex/Gable roof representing residential construction)
    const roofGroup = new THREE.Group();
    const roofGeom = new THREE.ConeGeometry(2.6, 1.8, 4);
    const roofMesh = new THREE.Mesh(roofGeom, structureMaterial);
    roofMesh.rotation.y = Math.PI / 4; // Align flat edges
    roofMesh.position.y = 2;
    roofGroup.add(roofMesh);
    architecturalGroup.add(roofGroup);

    // Add a structural outer enclosing sphere for futuristic sci-fi blueprint styling
    const sphereGeometry = new THREE.SphereGeometry(4.5, 16, 16);
    const sphereMaterial = new THREE.MeshBasicMaterial({
      color: 0xC9A227,
      wireframe: true,
      transparent: true,
      opacity: 0.15,
    });
    const outerSphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
    architecturalGroup.add(outerSphere);

    // 5. Grid helper (Blueprint drafting floor)
    const gridHelper = new THREE.GridHelper(12, 12, 0xC9A227, 0x0F2D52);
    gridHelper.position.y = -1.2;
    (gridHelper.material as THREE.Material).transparent = true;
    (gridHelper.material as THREE.Material).opacity = 0.35;
    scene.add(gridHelper);

    // 6. Flying particle points representing construction dust/sparks
    const particlesCount = 120;
    const particlesGeometry = new THREE.BufferGeometry();
    const positionsArr = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i += 3) {
      positionsArr[i] = (Math.random() - 0.5) * 15; // X
      positionsArr[i + 1] = (Math.random() - 0.5) * 10 + 1; // Y
      positionsArr[i + 2] = (Math.random() - 0.5) * 15; // Z
    }

    particlesGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positionsArr, 3)
    );

    const particlesMaterial = new THREE.PointsMaterial({
      color: 0xC9A227,
      size: 0.05,
      transparent: true,
      opacity: 0.6,
    });

    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    // 7. Event Listeners
    // Scroll progress handler
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        scrollProgressRef.current = scrollY / totalHeight;
      }
    };

    // Mouse movement inside canvas boundary
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      mouseRef.current = { x, y };
    };

    // Initial load hook
    window.addEventListener("scroll", handleScroll, { passive: true });
    container.addEventListener("mousemove", handleMouseMove, { passive: true });

    // 8. Animation Cycle
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();
      const scroll = scrollProgressRef.current;
      const mouse = mouseRef.current;

      // Rotate group incrementally with time, strongly influenced by scroll
      architecturalGroup.rotation.y = elapsedTime * 0.15 + scroll * Math.PI * 2.5;
      architecturalGroup.rotation.x = Math.sin(elapsedTime * 0.2) * 0.1 + scroll * 0.4;
      
      // Floating animated roof
      roofMesh.position.y = 2 + Math.sin(elapsedTime * 1.5) * 0.12;

      // Float sparks upward
      const positions = particlesGeometry.attributes.position.array as Float32Array;
      for (let i = 1; i < positions.length; i += 3) {
        positions[i] += 0.015; // float upward
        if (positions[i] > 6) {
          positions[i] = -4; // reset to bottom
        }
      }
      particlesGeometry.attributes.position.needsUpdate = true;

      // Direct interactive camera interpolation relative to mouse hover
      const targetCameraX = mouse.x * 2.5;
      const targetCameraY = 3 + mouse.y * 1.5 + scroll * 2;
      const targetCameraZ = 11 - scroll * 4; // Camera zooms in on scroll

      camera.position.x += (targetCameraX - camera.position.x) * 0.05;
      camera.position.y += (targetCameraY - camera.position.y) * 0.05;
      camera.position.z += (targetCameraZ - camera.position.z) * 0.05;

      camera.lookAt(0, 0.8, 0);

      renderer.render(scene, camera);
    };

    animate();

    // 9. Handle Resize gracefully
    const resizeObserver = new ResizeObserver((entries) => {
      if (!entries || entries.length === 0) return;
      const { width, height } = entries[0].contentRect;
      if (width === 0 || height === 0) return;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    });
    
    resizeObserver.observe(container);

    // Clean up
    return () => {
      window.removeEventListener("scroll", handleScroll);
      container.removeEventListener("mousemove", handleMouseMove);
      resizeObserver.disconnect();
      cancelAnimationFrame(animationFrameId);
      
      // Memory cleanup
      baseGeometry.dispose();
      cylinderGeometry.dispose();
      midGeometry.dispose();
      roofGeom.dispose();
      sphereGeometry.dispose();
      particlesGeometry.dispose();
      
      structureMaterial.dispose();
      navyMaterial.dispose();
      sphereMaterial.dispose();
      particlesMaterial.dispose();
      
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative w-full h-[350px] md:h-[450px] max-w-lg mx-auto bg-slate-950/40 rounded-3xl border border-dashed border-[#C9A227]/30 overflow-hidden">
      {/* Blueprint Grid Lines Accent */}
      <div className="absolute inset-0 pointer-events-none opacity-40 bg-[radial-gradient(#C9A227_1px,transparent_1px)] [background-size:16px_16px]"></div>
      
      {/* Animated ThreeJS container */}
      <div ref={containerRef} className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Floating HUD Labels (Architectural Design Honesty) */}
      <div className="absolute bottom-4 left-4 font-mono text-[9px] text-[#C9A227] tracking-widest uppercase bg-[#0F2D52]/90 px-2.5 py-1 rounded-md border border-[#C9A227]/30 backdrop-blur-md">
        Interactive 3D Blueprint • Scroll to Rotate & Zoom
      </div>

      <div className="absolute top-4 right-4 font-mono text-[9px] text-gray-400 tracking-wider">
        ACTIVE RENDER: SYSTEM_3D_GABLE
      </div>
    </div>
  );
}
