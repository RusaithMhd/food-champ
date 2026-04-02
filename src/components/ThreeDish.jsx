import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Cylinder, Torus, Sphere } from '@react-three/drei';

const ProceduralBiryani = () => {
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.2;
    }
  });

  return (
    <group ref={groupRef} scale={1.5} position={[0, -0.5, 0]}>
      {/* Plate Base */}
      <Cylinder args={[2, 1.5, 0.2, 64]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#2d2d2d" metalness={0.8} roughness={0.2} />
      </Cylinder>
      {/* Plate Rim */}
      <Torus args={[2, 0.1, 16, 100]} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.1, 0]}>
        <meshStandardMaterial color="#C9A45C" metalness={1} roughness={0.1} />
      </Torus>

      {/* Biryani Mound (Squashed Sphere) */}
      <Sphere args={[1.5, 64, 64]} position={[0, 0.5, 0]} scale={[1, 0.6, 1]}>
        <meshStandardMaterial 
          color="#d48a35" 
          roughness={1} 
          bumpScale={0.5}
        />
      </Sphere>

      {/* Garnish / Meat Pieces */}
      <Sphere args={[0.2, 16, 16]} position={[0.5, 1.2, 0.5]}>
        <meshStandardMaterial color="#5c3a21" roughness={0.8} />
      </Sphere>
      <Sphere args={[0.25, 16, 16]} position={[-0.6, 1.1, -0.3]}>
        <meshStandardMaterial color="#5c3a21" roughness={0.8} />
      </Sphere>
      {/* Egg half */}
      <Sphere args={[0.2, 32, 32]} position={[0, 1.3, -0.5]} scale={[1.2, 0.8, 1]}>
        <meshStandardMaterial color="#f4f4f4" roughness={0.5} />
      </Sphere>
      {/* Mint Leaf */}
      <Cylinder args={[0.1, 0.1, 0.05, 3]} position={[0, 1.4, 0]} rotation={[0.5, 0, 0.5]}>
        <meshStandardMaterial color="#2e8b57" />
      </Cylinder>
    </group>
  );
};

const ThreeDish = () => {
  return (
    <div style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}>
      <Canvas camera={{ position: [0, 4, 8], fov: 45 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 15, 10]} intensity={1.5} color="#ffdca8" />
        <spotLight position={[-10, 10, -10]} intensity={1} color="#C9A45C" />
        <ProceduralBiryani />
        <Environment preset="city" />
        <OrbitControls enableZoom={false} autoRotate={false} />
      </Canvas>
    </div>
  );
};

export default ThreeDish;
