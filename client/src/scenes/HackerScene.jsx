import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getStarDotTexture } from './proceduralTextures';

function CyberCore() {
  const outerRef = useRef();
  const midRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const nodesRef = useRef();

  const nodePositions = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 24; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / 24);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 3.25;
      arr.push([
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi),
        r * Math.sin(phi) * Math.sin(theta),
      ]);
    }
    return arr;
  }, []);

  useFrame((state, rawDelta) => {
    const d = Math.min(rawDelta, 0.05);
    if (outerRef.current) {
      outerRef.current.rotation.y += d * 0.22;
      outerRef.current.rotation.x += d * 0.08;
    }
    if (midRef.current) {
      midRef.current.rotation.y -= d * 0.38;
      midRef.current.rotation.z += d * 0.16;
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z += d * 0.45;
    if (ring2Ref.current) ring2Ref.current.rotation.x -= d * 0.35;
    if (nodesRef.current) nodesRef.current.rotation.y += d * 0.18;

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, state.pointer.x * 1.4, d * 2.5);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, 1.2 + state.pointer.y * 0.8, d * 2.5);
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <group position={[0, 0.3, -1]}>
      {/* Outer geodesic wireframe shield */}
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[2.55, 2]} />
        <meshBasicMaterial color="#10B981" wireframe transparent opacity={0.32} />
      </mesh>

      {/* Mid rotating cyber prism */}
      <mesh ref={midRef}>
        <octahedronGeometry args={[1.55, 0]} />
        <meshBasicMaterial color="#22D3EE" wireframe transparent opacity={0.68} />
      </mesh>

      {/* Hot energy core */}
      <mesh>
        <dodecahedronGeometry args={[0.55, 0]} />
        <meshBasicMaterial color="#6EE7B7" wireframe />
      </mesh>

      {/* Counter-rotating scanner rings */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 2.2, 0, 0]}>
        <torusGeometry args={[3.5, 0.025, 16, 120]} />
        <meshBasicMaterial color="#10B981" transparent opacity={0.62} />
      </mesh>
      <mesh ref={ring2Ref} rotation={[Math.PI / 3.2, Math.PI / 4, 0]}>
        <torusGeometry args={[3.9, 0.018, 16, 120]} />
        <meshBasicMaterial color="#22D3EE" transparent opacity={0.45} />
      </mesh>

      {/* Orbiting data cube nodes */}
      <group ref={nodesRef}>
        {nodePositions.map((pos, idx) => (
          <mesh key={idx} position={pos} scale={0.14}>
            <boxGeometry args={[1, 1, 1]} />
            <meshBasicMaterial color={idx % 2 === 0 ? '#34D399' : '#22D3EE'} wireframe />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function DataParticles() {
  const starTex = useMemo(() => getStarDotTexture('star'), []);
  const ref = useRef();
  const { positions, colors } = useMemo(() => {
    const count = 900;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const c1 = new THREE.Color('#10B981');
    const c2 = new THREE.Color('#22D3EE');
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 38;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = -2 - Math.random() * 24;
      const c = i % 3 === 0 ? c2 : c1;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, []);

  useFrame((_, rawDelta) => {
    if (ref.current) ref.current.rotation.y += Math.min(rawDelta, 0.05) * 0.02;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={starTex}
        size={0.28}
        vertexColors
        transparent
        opacity={0.7}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function HackerScene() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 1.2, 9.8], fov: 50, near: 0.2, far: 100 }}
      gl={{ antialias: true, powerPreference: 'high-performance', alpha: true }}
    >
      <fog attach="fog" args={['#020806', 8, 32]} />
      {/* Glowing perspective neon cyber grid floor */}
      <gridHelper args={[60, 44, '#10B981', '#064E3B']} position={[0, -3.4, -6]} />
      <gridHelper args={[60, 44, '#0D9488', '#022C22']} position={[0, 6.2, -10]} />
      <DataParticles />
      <CyberCore />
    </Canvas>
  );
}
