import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import StarField from './StarField';
import { portalDiskVertexShader, portalDiskFragmentShader } from './shaders';
import { getSoftGlowTexture } from './proceduralTextures';

function EventHorizonPortal({ warping }) {
  const groupRef = useRef();
  const outerRingRef = useRef();
  const shardsRef = useRef();
  const diskMatRef = useRef();

  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);
  const glowViolet = useMemo(() => getSoftGlowTexture('rgba(139,92,246,0.55)', 'rgba(34,211,238,0.16)'), []);
  const glowGold = useMemo(() => getSoftGlowTexture('rgba(245,199,107,0.5)', 'rgba(244,114,182,0.12)'), []);

  const shards = useMemo(() => {
    return Array.from({ length: 28 }, (_, i) => {
      const a = (i / 28) * Math.PI * 2;
      const r = 4.55 + Math.sin(i * 3.1) * 0.48;
      return {
        pos: [Math.cos(a) * r, Math.sin(a) * r, (Math.random() - 0.5) * 1.4],
        scale: 0.08 + Math.random() * 0.14,
        rot: [Math.random() * Math.PI, Math.random() * Math.PI, 0],
        color: i % 3 === 0 ? '#F5C76B' : i % 2 === 0 ? '#22D3EE' : '#C4B5FD',
      };
    });
  }, []);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    if (diskMatRef.current) {
      diskMatRef.current.uniforms.uTime.value += delta * (warping ? 4.2 : 1.0);
    }
    if (groupRef.current) {
      // Smooth parallax toward mouse cursor
      const targetX = state.pointer.x * 0.25;
      const targetY = state.pointer.y * 0.18;
      groupRef.current.rotation.y += (targetX - groupRef.current.rotation.y) * delta * 2.5;
      groupRef.current.rotation.x += (-targetY - groupRef.current.rotation.x) * delta * 2.5;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z -= delta * (warping ? 2.5 : 0.24);
    }
    if (shardsRef.current) {
      shardsRef.current.rotation.z += delta * (warping ? 2.1 : 0.16);
    }
    if (warping) {
      state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, -2.5, delta * 1.65);
    } else {
      const targetZ = 12.6 + Math.sin(state.clock.elapsedTime * 0.35) * 0.35;
      state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, delta * 1.2);
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.15, 0]}>
      {/* Volumetric Nebula Backdrop Glows */}
      <mesh position={[-7, 3, -18]}>
        <planeGeometry args={[28, 28]} />
        <meshBasicMaterial map={glowViolet} transparent opacity={0.55} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh position={[7, -2.5, -20]}>
        <planeGeometry args={[26, 26]} />
        <meshBasicMaterial map={glowGold} transparent opacity={0.42} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>

      {/* Swirling Relativistic Accretion Portal Shader */}
      <mesh>
        <planeGeometry args={[10.8, 10.8]} />
        <shaderMaterial
          ref={diskMatRef}
          vertexShader={portalDiskVertexShader}
          fragmentShader={portalDiskFragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Inner Dark Event Horizon Core */}
      <mesh position={[0, 0, -0.08]}>
        <circleGeometry args={[1.68, 64]} />
        <meshBasicMaterial color="#020208" />
      </mesh>

      {/* Precision Glowing Outer Torus Frame */}
      <mesh ref={outerRingRef}>
        <torusGeometry args={[3.95, 0.032, 24, 160]} />
        <meshBasicMaterial color="#C4B5FD" transparent opacity={0.75} />
      </mesh>
      <mesh rotation={[0.25, 0.2, 0]}>
        <torusGeometry args={[4.28, 0.018, 16, 160]} />
        <meshBasicMaterial color="#22D3EE" transparent opacity={0.55} />
      </mesh>
      <mesh rotation={[-0.22, -0.15, 0.4]}>
        <torusGeometry args={[4.6, 0.016, 16, 160]} />
        <meshBasicMaterial color="#F5C76B" transparent opacity={0.48} />
      </mesh>

      {/* Floating Crystalline Energy Shards */}
      <group ref={shardsRef}>
        {shards.map((s, idx) => (
          <mesh key={idx} position={s.pos} rotation={s.rot} scale={s.scale}>
            <octahedronGeometry args={[1, 0]} />
            <meshBasicMaterial color={s.color} toneMapped={false} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function PortalScene({ warping = false }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.2, 12.6], fov: 50, near: 0.5, far: 260 }}
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.12,
      }}
    >
      <color attach="background" args={['#03030A']} />
      <ambientLight intensity={0.4} />
      <StarField starCount={4600} spiralCount={7200} warping={warping} rotationSpeed={0.04} />
      <EventHorizonPortal warping={warping} />
      <EffectComposer multisampling={0}>
        <Bloom mipmapBlur luminanceThreshold={0.55} intensity={0.62} />
        <Vignette offset={0.28} darkness={0.56} />
      </EffectComposer>
    </Canvas>
  );
}
