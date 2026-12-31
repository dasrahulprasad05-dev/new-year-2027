import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import {
  getPlanetTexture,
  getCloudTexture,
  getRingTexture,
} from './proceduralTextures';
import { atmosphereVertexShader, atmosphereFragmentShader } from './shaders';

function buildRadialRingGeometry(innerRadius, outerRadius, segments = 128) {
  const geo = new THREE.RingGeometry(innerRadius, outerRadius, segments, 1);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  const v3 = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v3.fromBufferAttribute(pos, i);
    const r = v3.length();
    const u = (r - innerRadius) / (outerRadius - innerRadius);
    uv.setXY(i, u, 0.5);
  }
  geo.rotateX(-Math.PI / 2);
  return geo;
}

export default function Planet({
  planet,
  isSelected,
  anySelected = false,
  hasGoal,
  onSelect,
  onPositionUpdate,
  paused = false,
}) {
  const orbitGroupRef = useRef();
  const planetRef = useRef();
  const cloudRef = useRef();
  const angleRef = useRef(planet.initialAngle);
  const moonRefs = useRef([]);
  const beaconRef = useRef();
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered]);

  const surfaceTex = useMemo(() => getPlanetTexture(planet.id), [planet.id]);
  const cloudTex = useMemo(
    () => (planet.hasClouds ? getCloudTexture(planet.id) : null),
    [planet.id, planet.hasClouds]
  );
  const ringTex = useMemo(
    () => (planet.hasRing ? getRingTexture(planet.ringStyle || 'cassini') : null),
    [planet.hasRing, planet.ringStyle]
  );

  const ringGeo = useMemo(() => {
    if (!planet.hasRing) return null;
    if (planet.ringStyle === 'cassini') {
      return buildRadialRingGeometry(planet.radius * 1.34, planet.radius * 2.42, 160);
    }
    return buildRadialRingGeometry(planet.radius * 1.38, planet.radius * 1.82, 128);
  }, [planet.hasRing, planet.radius, planet.ringStyle]);

  const tiltQuat = useMemo(() => {
    const euler = new THREE.Euler(planet.orbitTiltX || 0, 0, planet.orbitTiltZ || 0);
    return new THREE.Quaternion().setFromEuler(euler);
  }, [planet.orbitTiltX, planet.orbitTiltZ]);

  const tempWorldVec = useMemo(() => new THREE.Vector3(), []);

  const orbitLineGeometry = useMemo(() => {
    const pts = [];
    const segments = 160;
    for (let i = 0; i <= segments; i++) {
      const a = (i / segments) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * planet.orbitRadius, 0, Math.sin(a) * planet.orbitRadius));
    }
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, [planet.orbitRadius]);

  const atmosphereUniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color(planet.atmosphereColor) },
      uIntensity: { value: isSelected || hovered ? 1.1 : 0.72 },
      uPower: { value: planet.id === 'venus' ? 2.5 : 3.2 },
    }),
    [planet.atmosphereColor, planet.id]
  );

  useEffect(() => {
    atmosphereUniforms.uIntensity.value = isSelected ? 1.32 : hovered ? 1.08 : 0.78;
  }, [isSelected, hovered, atmosphereUniforms]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    if (!paused && !isSelected) {
      angleRef.current += delta * planet.orbitSpeed;
    }

    const localX = Math.cos(angleRef.current) * planet.orbitRadius;
    const localZ = Math.sin(angleRef.current) * planet.orbitRadius;

    if (orbitGroupRef.current) {
      orbitGroupRef.current.position.set(localX, 0, localZ);
    }

    if (onPositionUpdate) {
      tempWorldVec.set(localX, 0, localZ).applyQuaternion(tiltQuat);
      onPositionUpdate(planet.id, tempWorldVec.x, tempWorldVec.y, tempWorldVec.z);
    }

    if (planetRef.current) {
      planetRef.current.rotation.y += delta * (isSelected ? 0.22 : 0.14);
    }
    if (cloudRef.current) {
      cloudRef.current.rotation.y += delta * 0.2;
    }

    moonRefs.current.forEach((mObj, idx) => {
      if (!mObj) return;
      const m = planet.moons[idx];
      const t = state.clock.elapsedTime * m.speed + idx * 2.1;
      mObj.position.set(
        Math.cos(t) * m.distance,
        Math.sin(t * 0.7) * 0.22,
        Math.sin(t) * m.distance
      );
    });

    if (beaconRef.current) {
      beaconRef.current.rotation.z += delta * 0.9;
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 3.2) * 0.06;
      beaconRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <group rotation={[planet.orbitTiltX || 0, 0, planet.orbitTiltZ || 0]}>
      {/* Crisp flicker-free orbital path line */}
      <lineLoop geometry={orbitLineGeometry}>
        <lineBasicMaterial
          color={isSelected || hovered ? planet.accent : '#8B5CF6'}
          transparent
          opacity={isSelected ? 0.72 : hovered ? 0.5 : 0.26}
          depthWrite={false}
        />
      </lineLoop>

      {/* Planet orbiting anchor */}
      <group ref={orbitGroupRef}>
        <group
          rotation={[0, 0, planet.tilt]}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(planet);
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
          }}
          onPointerOut={() => setHovered(false)}
        >
          {/* Core planet sphere */}
          <mesh ref={planetRef}>
            <sphereGeometry args={[planet.radius, 64, 64]} />
            <meshStandardMaterial
              map={surfaceTex}
              roughness={planet.id === 'earth' ? 0.58 : planet.id === 'mars' ? 0.85 : 0.68}
              metalness={planet.id === 'earth' ? 0.12 : 0.05}
              emissive={new THREE.Color(planet.accent)}
              emissiveIntensity={isSelected ? 0.12 : 0.04}
            />
          </mesh>

          {/* Animated clouds layer for Earth & Venus */}
          {cloudTex && (
            <mesh ref={cloudRef}>
              <sphereGeometry args={[planet.radius * 1.032, 48, 48]} />
              <meshStandardMaterial
                map={cloudTex}
                transparent
                opacity={planet.id === 'venus' ? 0.6 : 0.68}
                depthWrite={false}
                roughness={0.9}
              />
            </mesh>
          )}

          {/* Custom GLSL Fresnel Atmosphere Rim Glow */}
          <mesh>
            <sphereGeometry args={[planet.radius * 1.15, 48, 48]} />
            <shaderMaterial
              vertexShader={atmosphereVertexShader}
              fragmentShader={atmosphereFragmentShader}
              uniforms={atmosphereUniforms}
              transparent
              depthWrite={false}
              blending={THREE.AdditiveBlending}
              side={THREE.FrontSide}
            />
          </mesh>

          {/* Planetary rings (Cassini / gossamer / ice / rose) */}
          {ringGeo && ringTex && (
            <mesh geometry={ringGeo}>
              <meshBasicMaterial
                map={ringTex}
                transparent
                opacity={planet.ringStyle === 'cassini' ? 0.96 : 0.72}
                side={THREE.DoubleSide}
                depthWrite={false}
              />
            </mesh>
          )}

          {/* Illuminated Halo Beacon when user sets a goal or hovers */}
          {(hasGoal || hovered || isSelected) && (
            <mesh ref={beaconRef} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[planet.radius * 1.52, 0.025, 16, 100]} />
              <meshBasicMaterial
                color={planet.accent}
                transparent
                opacity={isSelected ? 0.92 : hasGoal ? 0.7 : 0.55}
                toneMapped={false}
              />
            </mesh>
          )}
        </group>

        {/* Orbiting Moons */}
        {planet.moons.map((m, idx) => (
          <mesh key={idx} ref={(el) => (moonRefs.current[idx] = el)}>
            <sphereGeometry args={[m.radius, 20, 20]} />
            <meshStandardMaterial color={m.color} roughness={0.85} />
          </mesh>
        ))}

        {/* Crisp constant-size 3D floating label (hidden when any planet dossier is open) */}
        {!anySelected && !isSelected && (
          <Html
            position={[0, planet.radius + 0.85, 0]}
            center
            zIndexRange={[10, 0]}
            style={{ pointerEvents: 'none' }}
          >
            <div
              className="flex flex-col items-center whitespace-nowrap transition-transform duration-200"
              style={{ transform: hovered ? 'scale(1.12)' : 'scale(1)' }}
            >
              <div className="flex items-center gap-1.5 rounded-full border border-white/20 bg-[#050614]/82 px-2.5 py-0.5 backdrop-blur-md">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{
                    backgroundColor: planet.accent,
                    boxShadow: `0 0 8px ${planet.accent}`,
                  }}
                />
                <span className="font-hud text-[9px] tracking-[0.2em] text-white">
                  {planet.name}
                </span>
                {hasGoal && (
                  <span className="text-[9px] text-[#F5C76B]" title="Goal Illuminated">
                    ✦
                  </span>
                )}
              </div>
              <span
                className="mt-0.5 font-serif-editorial text-xs italic tracking-wide drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]"
                style={{ color: planet.accent }}
              >
                {planet.theme}
              </span>
            </div>
          </Html>
        )}
      </group>
    </group>
  );
}
