// Custom GLSL shaders for luxury cinematic 3D atmosphere, Sol 2027 star, and Event Horizon Portal.

export const atmosphereVertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

export const atmosphereFragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform float uIntensity;
  uniform float uPower;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  void main() {
    vec3 viewDir = normalize(vViewPosition);
    float fresnel = pow(max(0.0, 1.0 - dot(vNormal, viewDir)), uPower);
    float alpha = fresnel * uIntensity;
    gl_FragColor = vec4(uColor * (1.2 + fresnel * 0.8), alpha);
  }
`;

export const sunVertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vPosition;
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const sunFragmentShader = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vPosition;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z
    );
  }

  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = p * 2.04 + vec3(0.12, -0.09, 0.15);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 p = normalize(vPosition) * 3.1;
    float t = uTime * 0.22;
    float n1 = fbm(p + vec3(t, -t * 0.6, t * 0.4));
    float n2 = fbm(p * 2.2 - vec3(t * 0.8, t * 0.3, -t * 0.5) + n1 * 1.4);
    float plasma = clamp(n1 * 0.45 + n2 * 0.72, 0.0, 1.0);

    vec3 deepOrange = vec3(0.95, 0.28, 0.06);
    vec3 gold = vec3(1.0, 0.72, 0.24);
    vec3 coreWhite = vec3(1.4, 1.28, 0.96);

    vec3 col = mix(deepOrange, gold, smoothstep(0.18, 0.62, plasma));
    col = mix(col, coreWhite, smoothstep(0.6, 0.92, plasma));

    float rim = pow(1.0 - max(0.0, dot(vNormal, vec3(0.0, 0.0, 1.0))), 2.1);
    col += vec3(1.2, 0.55, 0.15) * rim * 0.6;
    gl_FragColor = vec4(col, 1.0);
  }
`;

export const portalDiskVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const portalDiskFragmentShader = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  void main() {
    vec2 uv = (vUv - 0.5) * 2.0;
    float r = length(uv);
    float angle = atan(uv.y, uv.x);

    // Refined silky Interstellar accretion wisps
    float twist = angle + 3.2 / (r + 0.35) - uTime * 0.28;
    float streams = 0.5 + 0.5 * sin(twist * 4.0 + noise(vec2(r * 5.0, angle * 2.0)) * 3.0);
    float wisps = noise(vec2(r * 8.0 - uTime * 0.3, twist * 1.8));

    // Wide delicate outer halo with deep dark velvet center
    float innerEdge = smoothstep(0.32, 0.52, r);
    float outerEdge = 1.0 - smoothstep(0.68, 0.99, r);
    float ringMask = innerEdge * outerEdge;

    float fineLine = exp(-pow((r - 0.44) * 28.0, 2.0));
    float energy = ringMask * (0.28 + 0.58 * streams * wisps) + fineLine * 0.68;

    vec3 deepIndigo = vec3(0.30, 0.18, 0.62);
    vec3 cyanTint = vec3(0.10, 0.62, 0.78);
    vec3 warmGold = vec3(0.96, 0.74, 0.36);

    vec3 col = mix(deepIndigo, cyanTint, smoothstep(0.3, 0.85, streams) * 0.55);
    col = mix(col, warmGold, smoothstep(0.35, 0.75, 1.0 - r) * 0.65 + fineLine * 0.75);

    float alpha = clamp(energy * 0.78, 0.0, 0.82);
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;
