import { useCallback, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import StarField from './StarField';
import PlanetSystem from './PlanetSystem';
import { PLANET_BY_ID } from '../data/planets';
import { getSoftGlowTexture } from './proceduralTextures';

const OVERVIEW_POS = new THREE.Vector3(0, 22, 52);
const OVERVIEW_TARGET = new THREE.Vector3(0, 0, 0);

function NebulaBackdrop() {
  const violetGlow = useMemo(
    () => getSoftGlowTexture('rgba(139,92,246,0.42)', 'rgba(59,130,246,0.12)'),
    []
  );
  const cyanGlow = useMemo(
    () => getSoftGlowTexture('rgba(34,211,238,0.28)', 'rgba(139,92,246,0.08)'),
    []
  );
  const goldGlow = useMemo(
    () => getSoftGlowTexture('rgba(245,199,107,0.26)', 'rgba(244,114,182,0.08)'),
    []
  );

  return (
    <group>
      <mesh position={[-28, 12, -52]}>
        <planeGeometry args={[68, 68]} />
        <meshBasicMaterial map={violetGlow} transparent opacity={0.55} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh position={[32, -8, -56]}>
        <planeGeometry args={[62, 62]} />
        <meshBasicMaterial map={cyanGlow} transparent opacity={0.48} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh position={[4, 16, -64]}>
        <planeGeometry args={[58, 58]} />
        <meshBasicMaterial map={goldGlow} transparent opacity={0.4} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}

function SpaceCamera({ selectedId, planetPositionsRef, controlsRef, transitioningRef }) {
  const { camera } = useThree();
  const desiredPos = useRef(OVERVIEW_POS.clone());
  const desiredTarget = useRef(OVERVIEW_TARGET.clone());
  const lastSelected = useRef(null);

  useEffect(() => {
    if (selectedId === lastSelected.current) return;
    lastSelected.current = selectedId;
    transitioningRef.current = true;

    if (!selectedId) {
      desiredPos.current.copy(OVERVIEW_POS);
      desiredTarget.current.copy(OVERVIEW_TARGET);
    }
  }, [selectedId, transitioningRef]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const controls = controlsRef.current;
    if (!controls) return;

    if (selectedId) {
      const pPos = planetPositionsRef.current[selectedId];
      const planet = PLANET_BY_ID[selectedId];
      if (pPos && planet) {
        const toCam = new THREE.Vector3(pPos.x, 0, pPos.z).normalize();
        const side = new THREE.Vector3(-toCam.z, 0, toCam.x);
        const dist = planet.radius * (planet.hasRing ? 4.9 : 4.55);

        desiredTarget.current.set(
          pPos.x + side.x * (planet.radius * 1.15),
          pPos.y,
          pPos.z + side.z * (planet.radius * 1.15)
        );
        desiredPos.current.set(
          pPos.x + toCam.x * dist + side.x * (planet.radius * 1.35),
          pPos.y + planet.radius * 0.78,
          pPos.z + toCam.z * dist + side.z * (planet.radius * 1.35)
        );

        const speed = Math.min(1, delta * 3.4);
        camera.position.lerp(desiredPos.current, speed);
        controls.target.lerp(desiredTarget.current, speed);
        controls.update();
      }
    } else if (transitioningRef.current) {
      const speed = Math.min(1, delta * 2.8);
      camera.position.lerp(OVERVIEW_POS, speed);
      controls.target.lerp(OVERVIEW_TARGET, speed);
      controls.update();
      if (camera.position.distanceTo(OVERVIEW_POS) < 0.25) {
        transitioningRef.current = false;
      }
    }
  });

  return null;
}

export default function UniverseScene({
  selectedPlanet,
  goalsByPlanet,
  wishes,
  onSelectPlanet,
  paused = false,
}) {
  const controlsRef = useRef();
  const planetPositionsRef = useRef({});
  const transitioningRef = useRef(false);

  const handlePositionUpdate = useCallback((id, x, y, z) => {
    planetPositionsRef.current[id] = { x, y, z };
  }, []);

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 22, 52], fov: 50, near: 0.6, far: 420 }}
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.14,
      }}
      onPointerMissed={() => {
        if (selectedPlanet) onSelectPlanet(null);
      }}
    >
      <color attach="background" args={['#03030A']} />
      <ambientLight intensity={0.42} color="#B8C4EC" />
      <hemisphereLight args={['#8B5CF6', '#0B0D24', 0.45]} />

      <NebulaBackdrop />
      <StarField
        starCount={typeof window !== 'undefined' && window.innerWidth < 768 ? 2200 : 3800}
        spiralCount={typeof window !== 'undefined' && window.innerWidth < 768 ? 2600 : 5200}
        rotationSpeed={0.012}
      />

      <PlanetSystem
        selectedId={selectedPlanet?.id || null}
        goalsByPlanet={goalsByPlanet}
        wishes={wishes}
        onSelectPlanet={onSelectPlanet}
        onPositionUpdate={handlePositionUpdate}
        paused={paused}
      />

      <OrbitControls
        ref={controlsRef}
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        minDistance={6}
        maxDistance={96}
        maxPolarAngle={Math.PI * 0.72}
        minPolarAngle={Math.PI * 0.12}
        enabled={!selectedPlanet}
        onStart={() => {
          // Immediately yield to user drag/zoom so camera never fights or flickers
          transitioningRef.current = false;
        }}
      />

      <SpaceCamera
        selectedId={selectedPlanet?.id || null}
        planetPositionsRef={planetPositionsRef}
        controlsRef={controlsRef}
        transitioningRef={transitioningRef}
      />

      <EffectComposer multisampling={0}>
        <Bloom mipmapBlur luminanceThreshold={0.72} intensity={0.48} />
        <Vignette offset={0.28} darkness={0.52} />
      </EffectComposer>
    </Canvas>
  );
}
