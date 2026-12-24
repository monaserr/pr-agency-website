import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal.jsx';
import { reducedMotion, stats } from '../data.js';

function Counter({ target, suffix }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let raf;
    const io = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      if (reducedMotion()) { setValue(target); return; }
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / 1600, 1);
        setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [target]);
  return <span ref={ref}>{value}{suffix}</span>;
}

export default function Stats() {
  return (
    <section className="grid grid-cols-2 gap-x-3 gap-y-7 bg-pine px-4 py-11 text-center text-[#eef5f0] sm:px-6 lg:grid-cols-4 lg:gap-8 lg:px-16 lg:py-[4.5rem]">
      {stats.map((s, i) => (
        <Reveal key={s.label} delay={i * 90} className="min-w-0">
          <strong className="block font-serif text-[2.3rem] font-semibold leading-none text-gold-pale sm:text-5xl lg:text-[4rem]">
            <Counter target={s.target} suffix={s.suffix} />
          </strong>
          <span className="mt-2 block text-[0.9rem] opacity-85">{s.label}</span>
        </Reveal>
      ))}
    </section>
  );
}
