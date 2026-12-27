import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function Loader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onDone();
      return;
    }
    const tl = gsap.timeline({ onComplete: onDone });
    tl.fromTo('.chip-trace', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.7, stagger: 0.06, ease: 'power1.out' })
      .fromTo('.chip-core', { opacity: 0.2 }, { opacity: 1, duration: 0.4, ease: 'power1.out' }, 0.2)
      .fromTo(bar.current, { scaleX: 0 }, { scaleX: 1, duration: 1, ease: 'power2.inOut' }, 0)
      .to(root.current, { autoAlpha: 0, duration: 0.45, ease: 'power2.out' }, '+=0.1');
    const fallback = window.setTimeout(onDone, 3200);
    return () => {
      tl.kill();
      window.clearTimeout(fallback);
    };
  }, [onDone]);

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-charcoal"
      role="status"
      aria-live="polite"
    >
      <svg viewBox="0 0 120 120" className="h-24 w-24" aria-hidden="true">
        <g fill="none" stroke="#e8e6e1" strokeWidth="1.5" strokeLinecap="round">
          <rect className="chip-core" x="38" y="38" width="44" height="44" rx="4" />
          <path className="chip-trace" pathLength={1} strokeDasharray={1} d="M38 50 H18 M38 62 H18 M38 74 H18" />
          <path className="chip-trace" pathLength={1} strokeDasharray={1} d="M82 50 H102 M82 62 H102 M82 74 H102" />
          <path className="chip-trace" pathLength={1} strokeDasharray={1} d="M50 38 V18 M62 38 V18 M74 38 V18" />
          <path className="chip-trace" pathLength={1} strokeDasharray={1} d="M50 82 V102 M62 82 V102 M74 82 V102" />
          <circle className="chip-trace" pathLength={1} strokeDasharray={1} cx="18" cy="50" r="2" />
          <circle className="chip-trace" pathLength={1} strokeDasharray={1} cx="102" cy="74" r="2" />
        </g>
        <rect x="52" y="52" width="16" height="16" rx="2" fill="#7dd3fc" opacity="0.85" />
      </svg>
      <p className="mt-8 font-mono text-xs tracking-[0.3em] text-offwhite/80">INITIALIZING SANJAY.EXE</p>
      <div className="mt-5 h-px w-56 overflow-hidden bg-offwhite/15">
        <div ref={bar} className="h-px w-full origin-left bg-accent" />
      </div>
    </div>
  );
}
