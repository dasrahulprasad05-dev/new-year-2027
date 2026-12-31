import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { motion } from 'framer-motion';
import { Github, Globe, Code2, Sparkles, Compass, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

function HologramArtifact() {
  const outerRef = useRef();
  const innerRef = useRef();

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.35;
      outerRef.current.rotation.x += delta * 0.14;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.6;
      innerRef.current.rotation.z += delta * 0.25;
    }
  });

  return (
    <group>
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[2.1, 1]} />
        <meshBasicMaterial color="#8B5CF6" wireframe transparent opacity={0.45} />
      </mesh>
      <mesh ref={innerRef}>
        <octahedronGeometry args={[1.15, 0]} />
        <meshBasicMaterial color="#22D3EE" wireframe transparent opacity={0.85} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.35, 32, 32]} />
        <meshBasicMaterial color="#F5C76B" />
      </mesh>
    </group>
  );
}

const STACK = [
  'React 19',
  'Vite',
  'Three.js',
  'React Three Fiber',
  'Custom GLSL Shaders',
  'Postprocessing HDR Bloom',
  'Framer Motion',
  'Tailwind CSS v4',
  'Web Audio Synthesizer',
  'Express.js API',
  'Zod Validation',
  'AES-256-GCM Vault',
  'Prisma / PostgreSQL Ready',
];

export default function About() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#03030A] pb-24 pt-28">
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(circle at 76% 32%, rgba(139,92,246,0.22) 0%, transparent 45%), radial-gradient(circle at 18% 72%, rgba(245,199,107,0.14) 0%, transparent 45%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="font-hud text-[10px] tracking-[0.32em] text-[#22D3EE]">
              SECTOR 08 · ABOUT THE CREATOR
            </span>
            <h1 className="mt-3 font-display text-5xl font-bold tracking-tight text-white md:text-6xl">
              Built with craft by{' '}
              <span className="text-gradient-gold">Rahul</span>
            </h1>
            <p className="mt-4 font-serif-editorial text-2xl italic text-[#CBD5E1]">
              “A New Year deserves more than a static banner—it deserves an entire universe you can step inside.”
            </p>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#94A3B8]">
              Project Galaxy 2027 was designed as an interactive celebration of new beginnings. Every planet texture, glowing atmospheric Fresnel halo, event horizon vortex, fireworks burst, and ambient space chord is procedurally crafted right inside your browser for instant, luminous immersion.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="https://github.com/dasrahulprasad05-dev/new-year-2027"
                target="_blank"
                rel="noreferrer"
                className="btn-cosmic flex items-center gap-2 rounded-full px-6 py-3 font-hud text-[11px] font-semibold tracking-[0.18em] text-white"
              >
                <Github className="h-4 w-4" />
                <span>GITHUB</span>
              </a>
              <Link
                to="/explore"
                className="btn-ghost-glass flex items-center gap-2 rounded-full px-6 py-3 text-xs text-white"
              >
                <Compass className="h-4 w-4 text-[#22D3EE]" />
                <span>Return to Universe</span>
              </Link>
            </div>
          </div>

          {/* Interactive 3D Hologram Artifact */}
          <div className="h-[360px] w-full lg:col-span-5">
            <Canvas camera={{ position: [0, 0, 6.2], fov: 45 }}>
              <HologramArtifact />
            </Canvas>
          </div>
        </div>

        {/* Highlights Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {[
            {
              icon: Sparkles,
              title: 'Procedural 3D Universe',
              desc: 'Custom GLSL shaders power the Event Horizon portal, plasma Sol 2027 star, and Fresnel planetary atmospheres with selective HDR bloom.',
              accent: '#F5C76B',
            },
            {
              icon: ShieldCheck,
              title: 'Encrypted Time Capsules',
              desc: 'Messages to your future self are sealed with AES-256-GCM encryption and gated behind unique cryptographic access keys.',
              accent: '#22D3EE',
            },
            {
              icon: Code2,
              title: 'Production Architecture',
              desc: 'Clean React 19 + Vite frontend paired with a validated, rate-limited Express API and a PostgreSQL Prisma schema ready for deployment.',
              accent: '#A78BFA',
            },
          ].map(({ icon: Icon, title, desc, accent }) => (
            <motion.div
              key={title}
              whileHover={{ y: -4 }}
              className="glass-panel rounded-3xl p-6"
            >
              <div
                className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.04]"
                style={{ color: accent, boxShadow: `0 0 24px ${accent}25` }}
              >
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">{desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Tech Constellation */}
        <div className="glass-panel mt-10 rounded-3xl p-8">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 font-hud text-[10px] tracking-[0.26em] text-[#94A3B8]">
              <Globe className="h-3.5 w-3.5 text-[#22D3EE]" /> TECHNOLOGY CONSTELLATION
            </span>
            <span className="font-hud text-[10px] tracking-[0.2em] text-[#F5C76B]">
              GALAXY 2027 · v1.0
            </span>
          </div>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {STACK.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/12 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-[#E2E8F0]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
