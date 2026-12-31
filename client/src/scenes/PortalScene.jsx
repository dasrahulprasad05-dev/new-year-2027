import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getStarDotTexture, getSoftGlowTexture } from './proceduralTextures';
import { portalDiskVertexShader, portalDiskFragmentShader } from './shaders';

function VelvetStarfield({ warping }) {
  const starRef = useRef();
  const starTex = useMemo(() => getStarDotTexture('star'), []);
  const { positions, colors } = useMemo(() => {
    const count = typeof window !== 'undefined' && window.innerWidth < 768 ? 1600 : 2800;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#FFFFFF'),
      new THREE.Color('#FDE68A'),
      new THREE.Color('#C4B5FD'),
      new THREE.Color('#BAE6FD'),
    ];
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 90;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 58;
      pos[i * 3 + 2] = -6 - Math.random() * 68;
      const c = palette[i % palette.length];
      const b = 0.45 + Math.random() * 0.55;
      col[i * 3] = c.r * b;
      col[i * 3 + 1] = c.g * b;
      col[i * 3 + 2] = c.b * b;
    }
    return { positions: pos, colors: col };
  }, []);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    if (!starRef.current) return;
    starRef.current.rotation.z += delta * 0.008;
    if (warping) {
      starRef.current.position.z += delta * 28;
    }
  });

  return (
    <points ref={starRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={starTex}
        size={0.28}
        vertexColors
        transparent
        opacity={0.78}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

function InterstellarHorizon({ warping }) {
  const groupRef = useRef();
  const astrolabe1 = useRef();
  const astrolabe2 = useRef();
  const diskMatRef = useRef();
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);
  const glowGold = useMemo(
    () => getSoftGlowTexture('rgba(245,199,107,0.34)', 'rgba(139,92,246,0.12)'),
    []
  );
  const glowIndigo = useMemo(
    () => getSoftGlowTexture('rgba(99,102,241,0.32)', 'rgba(34,211,238,0.08)'),
    []
  );

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    if (diskMatRef.current) {
      diskMatRef.current.uniforms.uTime.value += delta * (warping ? 4.5 : 1.0);
    }
    if (groupRef.current) {
      const tx = state.pointer.x * 0.14;
      const ty = state.pointer.y * 0.08;
      groupRef.current.rotation.y += (tx - groupRef.current.rotation.y) * delta * 2.0;
      groupRef.current.rotation.x += (-ty - groupRef.current.rotation.x) * delta * 2.0;
    }
    if (astrolabe1.current) astrolabe1.current.rotation.z += delta * 0.08;
    if (astrolabe2.current) astrolabe2.current.rotation.z -= delta * 0.05;

    if (warping) {
      state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, -2.5, delta * 1.8);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Soft deep nebula aura far off-center (never washes out text!) */}
      <mesh position={[-12, 4.5, -24]}>
        <planeGeometry args={[28, 28]} />
        <meshBasicMaterial map={glowIndigo} transparent opacity={0.5} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh position={[12, -3.5, -22]}>
        <planeGeometry args={[28, 28]} />
        <meshBasicMaterial map={glowGold} transparent opacity={0.44} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>

      {/* Tilted cinematic Gargantua-style accretion horizon sitting gracefully BELOW headline */}
      <group position={[0, -2.55, -8.2]} rotation={[-1.18, 0.05, 0.08]}>
        <mesh>
          <planeGeometry args={[22, 22]} />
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

        {/* Razor-fine golden orbital hairline rings */}
        <mesh ref={astrolabe1}>
          <torusGeometry args={[6.4, 0.022, 16, 180]} />
          <meshBasicMaterial color="#F5C76B" transparent opacity={0.42} />
        </mesh>
        <mesh ref={astrolabe2}>
          <torusGeometry args={[8.1, 0.016, 16, 180]} />
          <meshBasicMaterial color="#A78BFA" transparent opacity={0.28} />
        </mesh>
        <mesh>
          <torusGeometry args={[9.9, 0.012, 16, 180]} />
          <meshBasicMaterial color="#22D3EE" transparent opacity={0.2} />
        </mesh>
      </group>

      {/* Subtle distant giant celestial arch silhouette framing upper horizon */}
      <mesh position={[0, -14.2, -16]}>
        <sphereGeometry args={[12.8, 64, 64]} />
        <meshBasicMaterial color="#02030A" />
      </mesh>
      <mesh position={[0, -14.2, -16.1]}>
        <sphereGeometry args={[13.02, 64, 64]} />
        <meshBasicMaterial color="#F5C76B" transparent opacity={0.14} side={THREE.BackSide} />
      </mesh>
    </group>
  );
}

export default function PortalScene({ warping = false }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.2, 12.2], fov: 48, near: 0.5, far: 160 }}
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.05,
      }}
    >
      <color attach="background" args={['#020208']} />
      <VelvetStarfield warping={warping} />
      <InterstellarHorizon warping={warping} />
    </Canvas>
  );
}
