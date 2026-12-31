import { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { getStarDotTexture, getSoftGlowTexture } from './proceduralTextures';

export const TIME_ERAS = [
  {
    year: 2027,
    title: 'Galaxy 2027',
    subtitle: 'The universe of new beginnings comes alive.',
    color: '#A78BFA',
    shape: 'torusknot',
    z: 0,
  },
  {
    year: 2024,
    title: 'Craft & Code',
    subtitle: 'Turning bold ideas into interactive experiences.',
    color: '#22D3EE',
    shape: 'dodecahedron',
    z: -12,
  },
  {
    year: 2020,
    title: 'The First Spark',
    subtitle: 'Curiosity discovered the magic of creating.',
    color: '#818CF8',
    shape: 'octahedron',
    z: -24,
  },
  {
    year: 2016,
    title: 'Wonder Years',
    subtitle: 'Dreaming beyond ordinary horizons.',
    color: '#34D399',
    shape: 'astrolabe',
    z: -36,
  },
  {
    year: 2012,
    title: 'Bright Imagination',
    subtitle: 'Every question was a new adventure.',
    color: '#FB923C',
    shape: 'icosahedron',
    z: -48,
  },
  {
    year: 2008,
    title: 'First Horizons',
    subtitle: 'Small footsteps under the same vast sky.',
    color: '#F472B6',
    shape: 'double-torus',
    z: -60,
  },
  {
    year: 2005,
    title: 'Developer Rahul Was Born',
    subtitle: 'Where the entire story began — a new star entered the world.',
    color: '#F5C76B',
    shape: 'origin',
    z: -74,
  },
];

function TunnelStars() {
  const starTex = useMemo(() => getStarDotTexture('star'), []);
  const { positions, colors } = useMemo(() => {
    const count = 2400;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#FFFFFF'),
      new THREE.Color('#A78BFA'),
      new THREE.Color('#22D3EE'),
      new THREE.Color('#F5C76B'),
      new THREE.Color('#F472B6'),
    ];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 3.6 + Math.random() * 14;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = Math.sin(angle) * radius;
      pos[i * 3 + 2] = 10 - Math.random() * 102;
      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, []);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={starTex}
        size={0.34}
        vertexColors
        transparent
        opacity={0.85}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

function EraGate({ era, index }) {
  const groupRef = useRef();
  const innerRef = useRef();
  const glowTex = useMemo(() => getSoftGlowTexture('#FFFFFF', era.color), [era.color]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    if (groupRef.current) {
      const dir = index % 2 === 0 ? 1 : -1;
      groupRef.current.rotation.z += delta * 0.22 * dir;
      groupRef.current.rotation.y += delta * 0.14 * dir;
    }
    if (innerRef.current) {
      innerRef.current.rotation.x -= delta * 0.35;
      innerRef.current.rotation.y += delta * 0.42;
    }
  });

  return (
    <group position={[0, 0, era.z]}>
      {/* Outer circular portal guide ring */}
      <mesh>
        <torusGeometry args={[3.4, 0.032, 16, 96]} />
        <meshBasicMaterial color={era.color} transparent opacity={0.55} />
      </mesh>

      <group ref={groupRef}>
        {era.shape === 'torusknot' && (
          <mesh>
            <torusKnotGeometry args={[2.0, 0.28, 128, 16, 2, 3]} />
            <meshBasicMaterial color={era.color} wireframe transparent opacity={0.62} />
          </mesh>
        )}

        {era.shape === 'dodecahedron' && (
          <>
            <mesh>
              <dodecahedronGeometry args={[2.55, 0]} />
              <meshBasicMaterial color={era.color} wireframe transparent opacity={0.72} />
            </mesh>
            <mesh ref={innerRef}>
              <icosahedronGeometry args={[1.25, 0]} />
              <meshBasicMaterial color="#FFFFFF" wireframe transparent opacity={0.48} />
            </mesh>
          </>
        )}

        {era.shape === 'octahedron' && (
          <>
            <mesh>
              <octahedronGeometry args={[2.65, 1]} />
              <meshBasicMaterial color={era.color} wireframe transparent opacity={0.68} />
            </mesh>
            <mesh ref={innerRef}>
              <tetrahedronGeometry args={[1.35, 0]} />
              <meshBasicMaterial color="#22D3EE" wireframe transparent opacity={0.78} />
            </mesh>
          </>
        )}

        {era.shape === 'astrolabe' && (
          <>
            <mesh rotation={[Math.PI / 3, 0, 0]}>
              <torusGeometry args={[2.5, 0.055, 16, 96]} />
              <meshBasicMaterial color={era.color} transparent opacity={0.85} />
            </mesh>
            <mesh rotation={[-Math.PI / 3, Math.PI / 4, 0]}>
              <torusGeometry args={[2.1, 0.045, 16, 96]} />
              <meshBasicMaterial color="#F5C76B" transparent opacity={0.75} />
            </mesh>
            <mesh ref={innerRef}>
              <icosahedronGeometry args={[0.95, 0]} />
              <meshBasicMaterial color={era.color} wireframe transparent opacity={0.82} />
            </mesh>
          </>
        )}

        {era.shape === 'icosahedron' && (
          <>
            <mesh>
              <icosahedronGeometry args={[2.6, 1]} />
              <meshBasicMaterial color={era.color} wireframe transparent opacity={0.6} />
            </mesh>
            <mesh ref={innerRef}>
              <boxGeometry args={[1.65, 1.65, 1.65]} />
              <meshBasicMaterial color="#F5C76B" wireframe transparent opacity={0.78} />
            </mesh>
          </>
        )}

        {era.shape === 'double-torus' && (
          <>
            <mesh>
              <torusGeometry args={[2.55, 0.14, 16, 72]} />
              <meshBasicMaterial color={era.color} wireframe transparent opacity={0.7} />
            </mesh>
            <mesh ref={innerRef} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[1.65, 0.1, 16, 64]} />
              <meshBasicMaterial color="#FDE68A" wireframe transparent opacity={0.75} />
            </mesh>
          </>
        )}

        {era.shape === 'origin' && (
          <>
            {/* Sacred golden supernova origin core for 2005 */}
            <sprite scale={[9.5, 9.5, 1]}>
              <spriteMaterial
                map={glowTex}
                color="#F5C76B"
                transparent
                opacity={0.9}
                blending={THREE.AdditiveBlending}
                depthWrite={false}
              />
            </sprite>
            <mesh>
              <sphereGeometry args={[0.95, 48, 48]} />
              <meshBasicMaterial color="#FFF8D6" />
            </mesh>
            <mesh rotation={[0.4, 0.2, 0]}>
              <torusGeometry args={[2.1, 0.045, 24, 128]} />
              <meshBasicMaterial color="#F5C76B" transparent opacity={0.92} />
            </mesh>
            <mesh rotation={[-0.5, 0.4, 0.3]}>
              <torusGeometry args={[2.8, 0.032, 24, 128]} />
              <meshBasicMaterial color="#F472B6" transparent opacity={0.75} />
            </mesh>
            <mesh ref={innerRef}>
              <dodecahedronGeometry args={[1.65, 0]} />
              <meshBasicMaterial color="#FDE68A" wireframe transparent opacity={0.85} />
            </mesh>
          </>
        )}
      </group>
    </group>
  );
}

function TimeTunnelCamera({ progressRef }) {
  const { camera } = useThree();
  const smoothZ = useRef(7.5);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    // progress 0 => z = 7.5 (viewing 2027 gate)
    // progress 1 => z = -66.5 (arrived at 2005 Golden Origin core!)
    const targetZ = 7.5 - progressRef.current * 74;
    smoothZ.current = THREE.MathUtils.lerp(smoothZ.current, targetZ, Math.min(1, delta * 6.5));
    camera.position.z = smoothZ.current;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, state.pointer.x * 0.65, delta * 3);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, state.pointer.y * 0.45, delta * 3);
    camera.lookAt(0, 0, smoothZ.current - 12);
  });

  return null;
}

export default function TimeTravelScene({ progressRef }) {
  // Subtle connecting tunnel spine rails
  const rails = useMemo(() => {
    return Array.from({ length: 6 }, (_, i) => {
      const a = (i / 6) * Math.PI * 2;
      const r = 3.4;
      const pts = [new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, 8), new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, -78)];
      return new THREE.BufferGeometry().setFromPoints(pts);
    });
  }, []);

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7.5], fov: 56, near: 0.2, far: 140 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
    >
      <color attach="background" args={['#04030D']} />
      <fog attach="fog" args={['#04030D', 12, 46]} />

      <TunnelStars />

      {rails.map((geo, i) => (
        <lineSegments key={i} geometry={geo}>
          <lineBasicMaterial color="#8B5CF6" transparent opacity={0.18} />
        </lineSegments>
      ))}

      {TIME_ERAS.map((era, idx) => (
        <EraGate key={era.year} era={era} index={idx} />
      ))}

      <TimeTunnelCamera progressRef={progressRef} />
    </Canvas>
  );
}
