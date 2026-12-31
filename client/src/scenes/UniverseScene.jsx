import { useCallback, useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import StarField from './StarField';
import PlanetSystem from './PlanetSystem';
import { PLANET_BY_ID } from '../data/planets';

const OVERVIEW_POS = new THREE.Vector3(0, 22, 46);
const OVERVIEW_TARGET = new THREE.Vector3(0, 0, 0);

function SpaceCamera({ selectedId, planetPositionsRef, controlsRef }) {
  const { camera } = useThree();
  const desiredPos = useRef(OVERVIEW_POS.clone());
  const desiredTarget = useRef(OVERVIEW_TARGET.clone());
  const transitioning = useRef(false);
  const lastSelected = useRef(null);

  useEffect(() => {
    if (selectedId === lastSelected.current) return;
    lastSelected.current = selectedId;
    transitioning.current = true;

    if (!selectedId) {
      desiredPos.current.copy(OVERVIEW_POS);
      desiredTarget.current.copy(OVERVIEW_TARGET);
    }
  }, [selectedId]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const controls = controlsRef.current;
    if (!controls) return;

    if (selectedId) {
      const pPos = planetPositionsRef.current[selectedId];
      const planet = PLANET_BY_ID[selectedId];
      if (pPos && planet) {
        // Offset camera target slightly right so the planet sits majestically left of the glass dossier
        const toCam = new THREE.Vector3(pPos.x, 0, pPos.z).normalize();
        const side = new THREE.Vector3(-toCam.z, 0, toCam.x);
        const dist = planet.radius * (planet.hasRing ? 4.4 : 3.9);

        desiredTarget.current.set(
          pPos.x + side.x * (planet.radius * 0.95),
          pPos.y,
          pPos.z + side.z * (planet.radius * 0.95)
        );
        desiredPos.current.set(
          pPos.x + toCam.x * dist + side.x * (planet.radius * 1.15),
          pPos.y + planet.radius * 0.85,
          pPos.z + toCam.z * dist + side.z * (planet.radius * 1.15)
        );

        const speed = Math.min(1, delta * 3.1);
        camera.position.lerp(desiredPos.current, speed);
        controls.target.lerp(desiredTarget.current, speed);
        controls.update();
      }
    } else if (transitioning.current) {
      const speed = Math.min(1, delta * 2.4);
      camera.position.lerp(OVERVIEW_POS, speed);
      controls.target.lerp(OVERVIEW_TARGET, speed);
      controls.update();
      if (camera.position.distanceTo(OVERVIEW_POS) < 0.25) {
        transitioning.current = false;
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

  const handlePositionUpdate = useCallback((id, x, y, z) => {
    planetPositionsRef.current[id] = { x, y, z };
  }, []);

  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 22, 46], fov: 46, near: 0.2, far: 400 }}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.12 }}
      onPointerMissed={() => {
        if (selectedPlanet) onSelectPlanet(null);
      }}
    >
      <color attach="background" args={['#03030A']} />
      <ambientLight intensity={0.28} color="#9BA8D9" />
      <hemisphereLight args={['#8B5CF6', '#050612', 0.35]} />

      <StarField starCount={5500} spiralCount={7500} rotationSpeed={0.014} />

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
        dampingFactor={0.055}
        minDistance={8}
        maxDistance={78}
        maxPolarAngle={Math.PI * 0.62}
        minPolarAngle={Math.PI * 0.16}
        enabled={!selectedPlanet}
      />

      <SpaceCamera
        selectedId={selectedPlanet?.id || null}
        planetPositionsRef={planetPositionsRef}
        controlsRef={controlsRef}
      />

      <EffectComposer multisampling={4}>
        <Bloom mipmapBlur luminanceThreshold={0.42} intensity={0.78} />
        <Vignette offset={0.26} darkness={0.58} />
      </EffectComposer>
    </Canvas>
  );
}
