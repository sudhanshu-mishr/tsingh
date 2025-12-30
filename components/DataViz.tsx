import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

interface BarProps {
  position: [number, number, number];
  height: number;
  delay: number;
}

const Bar: React.FC<BarProps> = ({ position, height, delay }) => {
  const meshRef = useRef<THREE.Mesh>(null!);
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const scaleY = 1 + Math.sin(time + delay) * 0.2;
    meshRef.current.scale.y = scaleY;
    meshRef.current.position.y = (height * scaleY) / 2;
  });

  return (
    <mesh ref={meshRef} position={position}>
      <boxGeometry args={[0.4, height, 0.4]} />
      <meshStandardMaterial 
        color="#c41e3a" 
        emissive="#c41e3a" 
        emissiveIntensity={0.5} 
        transparent 
        opacity={0.8} 
      />
    </mesh>
  );
};

const BarChart = () => {
  const groupRef = useRef<THREE.Group>(null!);
  
  useFrame(() => {
    groupRef.current.rotation.y += 0.005;
  });

  const bars: { pos: [number, number, number]; h: number; d: number }[] = [
    { pos: [-0.6, 0, -0.6], h: 1.2, d: 0 },
    { pos: [0.6, 0, -0.6], h: 1.8, d: 0.5 },
    { pos: [-0.6, 0, 0.6], h: 1.5, d: 1 },
    { pos: [0.6, 0, 0.6], h: 2.2, d: 1.5 },
    { pos: [0, 0, 0], h: 2.0, d: 0.8 },
  ];

  return (
    <group ref={groupRef}>
      {bars.map((bar, i) => (
        <Bar key={i} position={bar.pos} height={bar.h} delay={bar.d} />
      ))}
      <gridHelper args={[4, 10, 0x333333, 0x222222]} position={[0, -0.01, 0]} />
    </group>
  );
};

const DataViz3D: React.FC = () => {
  return (
    <div className="w-full h-64 md:h-80 opacity-80">
      <Canvas camera={{ position: [4, 4, 4], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
          <BarChart />
        </Float>
      </Canvas>
    </div>
  );
};

export default DataViz3D;