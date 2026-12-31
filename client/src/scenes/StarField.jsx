import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getStarDotTexture } from './proceduralTextures';

export default function StarField({
  starCount = 5500,
  spiralCount = 9000,
  warping = false,
  showSpiral = true,
  rotationSpeed = 0.025,
}) {
  const starRef = useRef();
  const spiralRef = useRef();
  const warpProgress = useRef(0);
  const starTex = useMemo(() => getStarDotTexture('star'), []);

  const { starPositions, starColors } = useMemo(() => {
    const positions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);
    const palette = [
      new THREE.Color('#FFFFFF'),
      new THREE.Color('#BFDBFE'),
      new THREE.Color('#DDD6FE'),
      new THREE.Color('#FDE68A'),
      new THREE.Color('#67E8F9'),
      new THREE.Color('#F9A8D4'),
    ];
    for (let i = 0; i < starCount; i++) {
      const r = 45 + Math.random() * 140;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      const c = palette[Math.floor(Math.random() * palette.length)];
      const brightness = 0.55 + Math.random() * 0.45;
      colors[i * 3] = c.r * brightness;
      colors[i * 3 + 1] = c.g * brightness;
      colors[i * 3 + 2] = c.b * brightness;
    }
    return { starPositions: positions, starColors: colors };
  }, [starCount]);

  const { spiralPositions, spiralColors } = useMemo(() => {
    const positions = new Float32Array(spiralCount * 3);
    const colors = new Float32Array(spiralCount * 3);
    const innerColor = new THREE.Color('#F5C76B');
    const midColor = new THREE.Color('#8B5CF6');
    const outerColor = new THREE.Color('#22D3EE');
    const accentColor = new THREE.Color('#F472B6');
    const arms = 4;
    const maxRadius = 46;

    for (let i = 0; i < spiralCount; i++) {
      const radius = Math.pow(Math.random(), 1.35) * maxRadius;
      const arm = i % arms;
      const branchAngle = (arm / arms) * Math.PI * 2;
      const spinAngle = radius * 0.165;
      const spread = (Math.random() - 0.5) * (0.45 + radius * 0.14);

      const x = Math.cos(branchAngle + spinAngle) * radius + spread * 2.2;
      const y = (Math.random() - 0.5) * (2.6 * Math.exp(-radius / 22) + 0.45);
      const z = Math.sin(branchAngle + spinAngle) * radius + spread * 2.2;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      const t = radius / maxRadius;
      const col = innerColor.clone();
      if (t < 0.48) col.lerp(midColor, t / 0.48);
      else col.copy(midColor).lerp(i % 7 === 0 ? accentColor : outerColor, (t - 0.48) / 0.52);

      const bright = 0.5 + Math.random() * 0.5;
      colors[i * 3] = col.r * bright;
      colors[i * 3 + 1] = col.g * bright;
      colors[i * 3 + 2] = col.b * bright;
    }
    return { spiralPositions: positions, spiralColors: colors };
  }, [spiralCount]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const targetWarp = warping ? 1 : 0;
    warpProgress.current += (targetWarp - warpProgress.current) * Math.min(1, delta * 3.5);

    if (starRef.current) {
      starRef.current.rotation.y += delta * 0.008;
      if (warpProgress.current > 0.01) {
        starRef.current.scale.z = 1 + warpProgress.current * 4.5;
        starRef.current.position.z += delta * warpProgress.current * 38;
      }
    }
    if (spiralRef.current) {
      spiralRef.current.rotation.y += delta * (rotationSpeed + warpProgress.current * 0.75);
    }
  });

  return (
    <group>
      <points ref={starRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[starPositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[starColors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          map={starTex}
          size={0.55}
          vertexColors
          transparent
          opacity={0.92}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>

      {showSpiral && (
        <points ref={spiralRef} rotation={[0.24, 0, -0.14]} position={[0, -0.6, -6]}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[spiralPositions, 3]} />
            <bufferAttribute attach="attributes-color" args={[spiralColors, 3]} />
          </bufferGeometry>
          <pointsMaterial
            map={starTex}
            size={0.44}
            vertexColors
            transparent
            opacity={0.48}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            sizeAttenuation
          />
        </points>
      )}
    </group>
  );
}
