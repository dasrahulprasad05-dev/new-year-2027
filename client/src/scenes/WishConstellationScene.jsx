import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import StarField from './StarField';
import { getSoftGlowTexture } from './proceduralTextures';

function LaunchingComet({ trigger }) {
  const cometRef = useRef();
  const tailRef = useRef();
  const progressRef = useRef(1);
  const lastIdRef = useRef(null);
  const glowTex = useMemo(() => getSoftGlowTexture('#FFFFFF', '#F5C76B'), []);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    if (trigger && trigger.id !== lastIdRef.current) {
      lastIdRef.current = trigger.id;
      progressRef.current = 0;
    }

    if (progressRef.current < 1) {
      progressRef.current = Math.min(1, progressRef.current + delta * 0.52);
      const t = progressRef.current;
      const eased = 1 - Math.pow(1 - t, 3);
      const start = new THREE.Vector3(0, -6.5, 9);
      const ctrl = new THREE.Vector3((trigger?.offsetX || 4), 5.5, -2);
      const end = new THREE.Vector3(
        trigger?.targetX ?? 6,
        trigger?.targetY ?? 7,
        trigger?.targetZ ?? -24
      );

      // Quadratic bezier arc
      const p = new THREE.Vector3()
        .addScaledVector(start, (1 - eased) * (1 - eased))
        .addScaledVector(ctrl, 2 * (1 - eased) * eased)
        .addScaledVector(end, eased * eased);

      if (cometRef.current) {
        cometRef.current.position.copy(p);
        const s = (1 - t * 0.45) * 3.8;
        cometRef.current.scale.set(s, s, 1);
        cometRef.current.visible = true;
      }
      if (tailRef.current) {
        tailRef.current.position.copy(p).add(new THREE.Vector3(-0.35, -0.55, 0.8));
        tailRef.current.scale.set(1.8, 1.8 + (1 - t) * 2.2, 1);
        tailRef.current.visible = true;
      }
    } else {
      if (cometRef.current) cometRef.current.visible = false;
      if (tailRef.current) tailRef.current.visible = false;
    }
  });

  const color = trigger?.color || '#F5C76B';
  return (
    <group>
      <sprite ref={cometRef} visible={false}>
        <spriteMaterial
          map={glowTex}
          color={color}
          transparent
          opacity={1}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </sprite>
      <sprite ref={tailRef} visible={false}>
        <spriteMaterial
          map={glowTex}
          color="#FFFFFF"
          transparent
          opacity={0.7}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </sprite>
    </group>
  );
}

function ConstellationField({ wishes = [] }) {
  const groupRef = useRef();
  const glowTex = useMemo(() => getSoftGlowTexture('#FFFFFF', 'rgba(139,92,246,0.4)'), []);

  const linePositions = useMemo(() => {
    const pts = [];
    const slice = wishes.slice(0, 18);
    for (let i = 0; i < slice.length - 1; i++) {
      const a = slice[i].starCoords || { x: (i - 4) * 5, y: Math.sin(i) * 5, z: -22 };
      const b = slice[i + 1].starCoords || { x: (i - 3) * 5, y: Math.sin(i + 1) * 5, z: -22 };
      pts.push(a.x * 0.55, a.y * 0.55, a.z * 0.85, b.x * 0.55, b.y * 0.55, b.z * 0.85);
    }
    return new Float32Array(pts);
  }, [wishes]);

  useFrame((state, rawDelta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += Math.min(rawDelta, 0.05) * 0.015;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.12) * 0.04;
    }
  });

  return (
    <group ref={groupRef}>
      {linePositions.length > 0 && (
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
          </bufferGeometry>
          <lineBasicMaterial color="#A78BFA" transparent opacity={0.22} />
        </lineSegments>
      )}
      {wishes.slice(0, 40).map((w, idx) => {
        const x = (w.starCoords?.x ?? (idx - 4) * 5) * 0.55;
        const y = (w.starCoords?.y ?? Math.sin(idx) * 5) * 0.55;
        const z = (w.starCoords?.z ?? -22) * 0.85;
        return (
          <sprite key={w.id || idx} position={[x, y, z]} scale={[2.4, 2.4, 1]}>
            <spriteMaterial
              map={glowTex}
              color={w.color || '#F5C76B'}
              transparent
              opacity={0.92}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </sprite>
        );
      })}
    </group>
  );
}

export default function WishConstellationScene({ wishes = [], launchTrigger = null }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.5, 16], fov: 50, near: 0.5, far: 260 }}
      gl={{ antialias: true, powerPreference: 'high-performance', toneMapping: THREE.ACESFilmicToneMapping }}
    >
      <color attach="background" args={['#03030A']} />
      <StarField starCount={3400} spiralCount={3800} rotationSpeed={0.012} />
      <ConstellationField wishes={wishes} />
      <LaunchingComet trigger={launchTrigger} />
      <EffectComposer multisampling={0}>
        <Bloom mipmapBlur luminanceThreshold={0.6} intensity={0.58} />
        <Vignette offset={0.28} darkness={0.56} />
      </EffectComposer>
    </Canvas>
  );
}
