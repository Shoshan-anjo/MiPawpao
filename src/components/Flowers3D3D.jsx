import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float } from '@react-three/drei';

function Flower({ position, color }) {
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh position={position}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {/* Petals */}
      {[...Array(6)].map((_, i) => (
        <mesh
          key={i}
          position={[
            position[0] + Math.cos((i / 6) * 2 * Math.PI) * 0.8,
            position[1] + Math.sin((i / 6) * 2 * Math.PI) * 0.8,
            position[2]
          ]}
        >
          <sphereGeometry args={[0.25, 32, 32]} />
          <meshStandardMaterial color={color === '#FFD700' ? '#FF69B4' : '#FFD700'} />
        </mesh>
      ))}
      {/* Corazón animado */}
      <mesh position={[position[0], position[1] + 1.2, position[2]]}>
        <torusGeometry args={[0.3, 0.12, 16, 100]} />
        <meshStandardMaterial color={'#FF0000'} />
      </mesh>
      <mesh position={[position[0] + 0.3, position[1] + 1.2, position[2]]} rotation={[0, 0, Math.PI / 4]}>
        <torusGeometry args={[0.3, 0.12, 16, 100]} />
        <meshStandardMaterial color={'#FF69B4'} />
      </mesh>
    </Float>
  );
}

export default function Flowers3D() {
  const flowers = [
    { position: [-2, 1, 0], color: '#d8b4fe' }, // purpleMain
    { position: [2, -1, 0], color: '#fbcfe8' }, // pinkMain
    { position: [0, 2, 0], color: '#e9d5ff' }, // purpleLight
    { position: [0, -2, 0], color: '#fce7f3' }, // pinkLight
  ];

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'absolute', top: 0, left: 0, zIndex: 0 }}>
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} />
        {flowers.map((flower, idx) => (
          <Flower key={idx} position={flower.position} color={flower.color} />
        ))}
        {/* Corazones flotando */}
        {[...Array(6)].map((_, i) => (
          <Float key={i} speed={1.5} rotationIntensity={0.5} floatIntensity={2}>
            <mesh position={[Math.cos((i / 6) * 2 * Math.PI) * 3, Math.sin((i / 6) * 2 * Math.PI) * 3, 0]}>
              <torusGeometry args={[0.4, 0.15, 16, 100]} />
              <meshStandardMaterial color={'#db2777'} />
            </mesh>
          </Float>
        ))}
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  );
}
