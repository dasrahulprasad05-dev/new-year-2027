import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { PLANETS } from '../data/planets';
import Planet from './Planet';
import { sunVertexShader, sunFragmentShader } from './shaders';
import { getSoftGlowTexture, getStarDotTexture } from './proceduralTextures';

function SolStar() {
  const matRef = useRef();
  const coronaRef = useRef();
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);
  const coronaTex = useMemo(
    () => getSoftGlowTexture('rgba(255,224,140,0.9)', 'rgba(249,115,22,0.28)'),
    []
  );

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    if (matRef.current) matRef.current.uniforms.uTime.value += delta;
    if (coronaRef.current) {
      const s = 14.5 + Math.sin(state.clock.elapsedTime * 1.1) * 0.45;
      coronaRef.current.scale.set(s, s, 1);
      coronaRef.current.lookAt(state.camera.position);
    }
  });

  return (
    <group>
      <mesh>
        <sphereGeometry args={[3.25, 64, 64]} />
        <shaderMaterial
          ref={matRef}
          vertexShader={sunVertexShader}
          fragmentShader={sunFragmentShader}
          uniforms={uniforms}
        />
      </mesh>
      <mesh ref={coronaRef}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial
          map={coronaTex}
          transparent
          opacity={0.78}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <pointLight intensity={135} distance={150} decay={1.1} color="#FFE4B5" />
      <pointLight intensity={42} distance={95} decay={1.15} color="#C4B5FD" position={[0, 14, -18]} />
    </group>
  );
}

function AsteroidBelt({ count = 1100 }) {
  const ref = useRef();
  const asteroidTex = useMemo(() => getStarDotTexture('asteroid'), []);
  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const c1 = new THREE.Color('#FDE68A');
    const c2 = new THREE.Color('#94A3B8');
    const c3 = new THREE.Color('#A78BFA');
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 16.0 + (Math.random() - 0.5) * 1.4;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 0.7;
      pos[i * 3 + 2] = Math.sin(a) * r;
      const c = i % 5 === 0 ? c1 : i % 3 === 0 ? c3 : c2;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, [count]);

  useFrame((_, rawDelta) => {
    if (ref.current) ref.current.rotation.y += Math.min(rawDelta, 0.05) * 0.032;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={asteroidTex}
        size={0.24}
        vertexColors
        transparent
        opacity={0.72}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

function WishStars({ wishes = [] }) {
  const glowTex = useMemo(() => getSoftGlowTexture('#FFFFFF', 'rgba(245,199,107,0.35)'), []);
  return (
    <group>
      {wishes.slice(0, 32).map((w, idx) => {
        const x = w.starCoords?.x ?? Math.cos(idx) * 32;
        const y = w.starCoords?.y ?? ((idx % 7) - 3) * 3;
        const z = w.starCoords?.z ?? -26 - (idx % 6) * 3;
        return (
          <sprite key={w.id || idx} position={[x, y, z]} scale={[1.8, 1.8, 1]}>
            <spriteMaterial
              map={glowTex}
              color={w.color || '#F5C76B'}
              transparent
              opacity={0.85}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </sprite>
        );
      })}
    </group>
  );
}

export default function PlanetSystem({
  selectedId,
  goalsByPlanet = {},
  wishes = [],
  onSelectPlanet,
  onPositionUpdate,
  paused = false,
}) {
  return (
    <group>
      <SolStar />
      <AsteroidBelt />
      {PLANETS.map((planet) => (
        <Planet
          key={planet.id}
          planet={planet}
          isSelected={selectedId === planet.id}
          anySelected={Boolean(selectedId)}
          hasGoal={Boolean(goalsByPlanet[planet.id]?.length)}
          onSelect={onSelectPlanet}
          onPositionUpdate={onPositionUpdate}
          paused={paused}
        />
      ))}
      <WishStars wishes={wishes} />
    </group>
  );
}
