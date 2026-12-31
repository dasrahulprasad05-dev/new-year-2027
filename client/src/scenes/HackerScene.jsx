import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getStarDotTexture, getSoftGlowTexture } from './proceduralTextures';

function CyberCore() {
  const outerRef = useRef();
  const midRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();
  const scanRingRef = useRef();
  const nodesRef = useRef();
  const glowTex = useMemo(() => getSoftGlowTexture('#6EE7B7', 'rgba(16,185,129,0.28)'), []);

  // Fibonacci sphere nodes + connected network filaments
  const { nodePositions, lineGeo } = useMemo(() => {
    const arr = [];
    const pts = [];
    const count = 32;
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 4.1 + (i % 3) * 0.45;
      const v = new THREE.Vector3(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi),
        r * Math.sin(phi) * Math.sin(theta)
      );
      arr.push([v.x, v.y, v.z]);
      pts.push(v);
    }
    const lineCoords = [];
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < 3.4) {
          lineCoords.push(
            pts[i].x, pts[i].y, pts[i].z,
            pts[j].x, pts[j].y, pts[j].z
          );
        }
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(lineCoords, 3));
    return { nodePositions: arr, lineGeo: geo };
  }, []);

  useFrame((state, rawDelta) => {
    const d = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;

    if (outerRef.current) {
      outerRef.current.rotation.y += d * 0.2;
      outerRef.current.rotation.x += d * 0.08;
    }
    if (midRef.current) {
      midRef.current.rotation.y -= d * 0.42;
      midRef.current.rotation.z += d * 0.18;
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z += d * 0.52;
    if (ring2Ref.current) ring2Ref.current.rotation.x -= d * 0.36;
    if (ring3Ref.current) ring3Ref.current.rotation.y += d * 0.65;
    if (nodesRef.current) nodesRef.current.rotation.y += d * 0.14;

    if (scanRingRef.current) {
      scanRingRef.current.position.y = Math.sin(t * 1.15) * 2.9;
      const scale = 1 + Math.cos(t * 1.15) * 0.06;
      scanRingRef.current.scale.set(scale, scale, 1);
    }

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, state.pointer.x * 1.8, d * 2.6);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, 1.15 + state.pointer.y * 0.9, d * 2.6);
    state.camera.lookAt(0, 0.2, -1);
  });

  return (
    <group position={[0, 0.25, -1.2]}>
      {/* Luminous emerald core glow halo */}
      <sprite scale={[7.8, 7.8, 1]}>
        <spriteMaterial
          map={glowTex}
          color="#10B981"
          transparent
          opacity={0.75}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </sprite>

      {/* Outer geodesic wireframe shield */}
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[2.75, 2]} />
        <meshBasicMaterial color="#10B981" wireframe transparent opacity={0.34} />
      </mesh>

      {/* Mid counter-rotating cyan prism */}
      <mesh ref={midRef}>
        <octahedronGeometry args={[1.65, 0]} />
        <meshBasicMaterial color="#22D3EE" wireframe transparent opacity={0.78} />
      </mesh>

      {/* Pulsing energy heart */}
      <mesh>
        <dodecahedronGeometry args={[0.62, 0]} />
        <meshBasicMaterial color="#A7F3D0" wireframe />
      </mesh>

      {/* 3-Axis Holographic Arcs */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 2.2, 0, 0]}>
        <torusGeometry args={[3.55, 0.028, 16, 120]} />
        <meshBasicMaterial color="#10B981" transparent opacity={0.72} />
      </mesh>
      <mesh ref={ring2Ref} rotation={[Math.PI / 3.2, Math.PI / 4, 0]}>
        <torusGeometry args={[4.05, 0.02, 16, 120, Math.PI * 1.35]} />
        <meshBasicMaterial color="#22D3EE" transparent opacity={0.62} />
      </mesh>
      <mesh ref={ring3Ref} rotation={[-Math.PI / 2.6, 0.4, 0.3]}>
        <torusGeometry args={[4.55, 0.016, 16, 120, Math.PI * 1.1]} />
        <meshBasicMaterial color="#6EE7B7" transparent opacity={0.45} />
      </mesh>

      {/* Vertical Laser Radar Sweep Ring */}
      <mesh ref={scanRingRef} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3.15, 0.032, 16, 100]} />
        <meshBasicMaterial color="#6EE7B7" transparent opacity={0.82} />
      </mesh>

      {/* Interconnected Cyber Neural Network Constellation */}
      <group ref={nodesRef}>
        <lineSegments geometry={lineGeo}>
          <lineBasicMaterial color="#10B981" transparent opacity={0.28} />
        </lineSegments>
        {nodePositions.map((pos, idx) => (
          <mesh key={idx} position={pos} scale={idx % 3 === 0 ? 0.16 : 0.11}>
            <octahedronGeometry args={[1, 0]} />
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
    const count = 1200;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const c1 = new THREE.Color('#10B981');
    const c2 = new THREE.Color('#22D3EE');
    const c3 = new THREE.Color('#A7F3D0');
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 42;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 22;
      pos[i * 3 + 2] = -2 - Math.random() * 28;
      const c = i % 7 === 0 ? c3 : i % 3 === 0 ? c2 : c1;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, []);

  useFrame((_, rawDelta) => {
    if (ref.current) ref.current.rotation.y += Math.min(rawDelta, 0.05) * 0.025;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={starTex}
        size={0.32}
        vertexColors
        transparent
        opacity={0.78}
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
      camera={{ position: [0, 1.15, 10.6], fov: 50, near: 0.2, far: 100 }}
      gl={{ antialias: true, powerPreference: 'high-performance', alpha: true }}
    >
      <fog attach="fog" args={['#020806', 8, 34]} />
      {/* Glowing perspective neon cyber grid floor & ceiling */}
      <gridHelper args={[72, 48, '#10B981', '#064E3B']} position={[0, -3.6, -6]} />
      <gridHelper args={[72, 48, '#0D9488', '#022C22']} position={[0, 6.6, -10]} />
      <DataParticles />
      <CyberCore />
    </Canvas>
  );
}
