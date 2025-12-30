import React, { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

const PolicyMonoliths = () => {
  const count = 12;
  const monoliths = useMemo(() => {
    return Array.from({ length: count }).map(() => ({
      position: [
        (Math.random() - 0.5) * 25,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 15
      ],
      scale: [
        Math.random() * 0.4 + 0.1,
        Math.random() * 4 + 1,
        Math.random() * 0.4 + 0.1
      ],
      speed: Math.random() * 0.3 + 0.1,
    }));
  }, []);

  return (
    <group>
      {monoliths.map((m, i) => (
        <Float key={i} speed={m.speed} rotationIntensity={1} floatIntensity={1}>
          <mesh position={m.position as any} scale={m.scale as any}>
            <boxGeometry />
            <meshStandardMaterial 
              color="#c41e3a" 
              transparent 
              opacity={0.04} 
              wireframe 
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
};

interface FountainPenProps {
  isDark: boolean;
}

const FountainPen: React.FC<FountainPenProps> = ({ isDark }) => {
  const penRef = useRef<THREE.Group>(null!);
  const { viewport } = useThree();
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = Math.min(window.scrollY / totalHeight, 1);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const xOffset = viewport.width / 4;

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (penRef.current) {
      const floatY = Math.sin(time * 0.8) * 0.2;
      
      penRef.current.rotation.z = (Math.PI / 4) + (scrollProgress * Math.PI * 0.5);
      penRef.current.rotation.y = time * 0.2 + (scrollProgress * Math.PI);
      
      penRef.current.position.y = floatY - (scrollProgress * 5);
      penRef.current.position.x = xOffset + (scrollProgress * 2);
    }
  });

  // Optimize pen body for visibility: White/Silver in Dark Mode, Charcoal in Light Mode
  const penBodyColor = isDark ? "#ffffff" : "#1e293b";
  const metalness = isDark ? 0.95 : 0.8;
  const roughness = isDark ? 0.05 : 0.2;

  return (
    <group ref={penRef} position={[xOffset, 0, 0]} scale={1.8}>
      {/* Pen Body */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 4, 32]} />
        <meshStandardMaterial color={penBodyColor} metalness={metalness} roughness={roughness} />
      </mesh>
      
      {/* Decorative Gold Elements */}
      <mesh position={[0, 0.8, 0]}>
        <cylinderGeometry args={[0.11, 0.11, 0.15, 32]} />
        <meshStandardMaterial color="#fbbf24" metalness={1} roughness={0.1} />
      </mesh>

      <mesh position={[0.12, 1.2, 0]} rotation={[0, 0, -0.1]}>
        <boxGeometry args={[0.04, 1.2, 0.06]} />
        <meshStandardMaterial color="#fbbf24" metalness={1} roughness={0.1} />
      </mesh>

      {/* Grip Section */}
      <mesh position={[0, -2, 0]}>
        <cylinderGeometry args={[0.1, 0.07, 0.8, 32]} />
        <meshStandardMaterial color={isDark ? "#d1d5db" : "#334155"} metalness={0.5} roughness={0.5} />
      </mesh>

      {/* The Nib */}
      <mesh position={[0, -2.5, 0]} rotation={[0, 0, Math.PI]}>
        <coneGeometry args={[0.08, 0.4, 4]} />
        <meshStandardMaterial color="#fbbf24" metalness={1} roughness={0.1} />
      </mesh>
      
      {/* Subliminal Point Light for the Pen itself in dark mode */}
      {isDark && <pointLight position={[0, 0, 1]} intensity={0.5} color="#ffffff" distance={3} />}
    </group>
  );
};

const WireframeGlobe = () => {
  const meshRef = useRef<THREE.Mesh>(null!);
  useFrame((state) => {
    meshRef.current.rotation.y += 0.0003;
  });

  return (
    <mesh ref={meshRef} scale={12}>
      <sphereGeometry args={[1, 64, 64]} />
      <meshStandardMaterial 
        color="#ffffff" 
        wireframe 
        transparent 
        opacity={0.01} 
      />
    </mesh>
  );
};

const GovernmentBuilding = () => {
  const groupRef = useRef<THREE.Group>(null!);
  const { viewport } = useThree();

  useFrame((state) => {
    const mouseX = state.pointer.x * 0.2;
    const mouseY = state.pointer.y * 0.1;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, mouseX, 0.05);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -mouseY, 0.05);
    
    const responsiveScale = Math.min(viewport.width / 12, 0.8);
    groupRef.current.scale.setScalar(responsiveScale);
  });

  return (
    <group ref={groupRef} position={[0, -1, 0]}>
      <mesh position={[0, -0.5, 0]}>
        <boxGeometry args={[6, 0.8, 3]} />
        <meshStandardMaterial color="#111" emissive="#c41e3a" emissiveIntensity={0.1} wireframe transparent opacity={0.1} />
      </mesh>
      <mesh position={[0, 1.6, 0]}>
        <sphereGeometry args={[1.2, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#c41e3a" transparent opacity={0.1} wireframe />
      </mesh>
    </group>
  );
};

interface ThreeSceneProps {
  isDark: boolean;
}

const ThreeScene: React.FC<ThreeSceneProps> = ({ isDark }) => {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas dpr={[1, 2]} gl={{ antialias: true }}>
        <PerspectiveCamera makeDefault position={[0, 0, 15]} fov={35} />
        <ambientLight intensity={isDark ? 0.8 : 1.2} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color={isDark ? "#ffffff" : "#c41e3a"} />
        <spotLight position={[-10, 20, 10]} angle={0.2} penumbra={1} intensity={1} />
        
        <group>
          <GovernmentBuilding />
          <WireframeGlobe />
          <PolicyMonoliths />
          <FountainPen isDark={isDark} />
        </group>

        <Sphere args={[25, 32, 32]}>
          <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.002} />
        </Sphere>
      </Canvas>
    </div>
  );
};

export default ThreeScene;