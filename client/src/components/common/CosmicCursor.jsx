import { useEffect, useRef } from 'react';

export default function CosmicCursor() {
  const haloRef = useRef(null);

  useEffect(() => {
    // Skip cursor halo on touch devices to save battery & frame budget
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const el = haloRef.current;
    if (!el) return;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let tx = x;
    let ty = y;
    let raf = 0;

    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
    };

    const tick = () => {
      x += (tx - x) * 0.14;
      y += (ty - y) * 0.14;
      el.style.transform = `translate3d(${x - 160}px, ${y - 160}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={haloRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-30 h-[320px] w-[320px] rounded-full opacity-20 mix-blend-screen"
      style={{
        background:
          'radial-gradient(circle, rgba(139,92,246,0.55) 0%, rgba(34,211,238,0.18) 40%, transparent 72%)',
      }}
    />
  );
}
