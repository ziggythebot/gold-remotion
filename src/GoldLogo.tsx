import React, { useRef } from 'react';
import { useCurrentFrame, AbsoluteFill } from 'remotion';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import { EffectComposer, Glitch } from '@react-three/postprocessing';
import { GlitchMode } from 'postprocessing';
import * as THREE from 'three';

const GoldBar: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const frame = useCurrentFrame();

  // Deterministic rotation: -90 to 90 degrees, then loop
  const rotationCycle = 180;
  const currentFrameMod = frame % rotationCycle;
  const rotationY = ((currentFrameMod / rotationCycle) * 180 - 90) * (Math.PI / 180);

  React.useEffect(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y = rotationY;
      meshRef.current.rotation.x = Math.PI * 0.05; // Slight tilt
    }
  }, [rotationY]);

  return (
    <mesh ref={meshRef} castShadow receiveShadow>
      {/* Gold bar dimensions: wider and flatter like a real ingot */}
      <boxGeometry args={[5, 1.2, 2]} />
      <meshStandardMaterial
        color="#FFD700"
        metalness={0.95}
        roughness={0.05}
        envMapIntensity={3.0}
      />
    </mesh>
  );
};

export const GoldLogo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: 'transparent' }}>
      <Canvas
        camera={{ position: [0, 0, 10], fov: 50 }}
        gl={{
          alpha: true,
          premultipliedAlpha: false,
          preserveDrawingBuffer: true,
        }}
      >
        {/* Lighting for metallic gold appearance */}
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={2.0} castShadow />
        <directionalLight position={[-10, -10, -5]} intensity={1.2} />
        <pointLight position={[5, 5, 5]} intensity={2.0} color="#FFD700" />
        <pointLight position={[-5, -5, 5]} intensity={1.0} color="#FFA500" />
        <spotLight position={[0, 8, 0]} intensity={1.5} color="#FFFFFF" angle={0.5} />

        {/* Environment map for metallic reflections */}
        <Environment preset="sunset" />

        <GoldBar />

        {/* Deterministic glitch effect */}
        <EffectComposer>
          <Glitch
            delay={[0.5, 1.0]}
            duration={[0.1, 0.3]}
            strength={[0.05, 0.15]}
            mode={GlitchMode.CONSTANT_MILD}
            active={true}
            ratio={0.85}
          />
        </EffectComposer>
      </Canvas>
    </AbsoluteFill>
  );
};
