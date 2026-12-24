import { useCallback, useEffect, useRef, useState } from 'react';
import Reveal from './Reveal.jsx';
import { quotes, reducedMotion } from '../data.js';

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [switching, setSwitching] = useState(false);
  const timer = useRef(null);
  const busy = useRef(false);

  const show = useCallback((next) => {
    const target = ((next % quotes.length) + quotes.length) % quotes.length;
    if (reducedMotion()) { setIndex(target); return; }
    if (busy.current) return;
    busy.current = true;
    setSwitching(true);
    setTimeout(() => { setIndex(target); setSwitching(false); busy.current = false; }, 230);
  }, []);

  const indexRef = useRef(0);
  useEffect(() => { indexRef.current = index; }, [index]);

  const restart = useCallback(() => {
    clearInterval(timer.current);
    if (!reducedMotion()) timer.current = setInterval(() => show(indexRef.current + 1), 6000);
  }, [show]);

  useEffect(() => { restart(); return () => clearInterval(timer.current); }, [restart]);
  const go = (next) => { show(next); restart(); };

  return (
    <section className="mx-auto flex max-w-[1000px] items-center gap-4 px-4 pb-14 text-center sm:px-6 sm:pb-16">
      <button type="button" aria-label="Previous testimonial" onClick={() => go(index - 1)}
        className="hidden h-[50px] w-[50px] shrink-0 place-items-center rounded-full border-[1.5px] border-ink text-lg transition duration-300 hover:bg-ink hover:text-cream active:scale-95 min-[641px]:grid">←</button>
      <Reveal as="figure" className={`min-w-0 flex-1 transition duration-200 ${switching ? 'translate-y-2.5 opacity-0' : ''}`}>
        <blockquote className="flex min-h-[6.2em] items-center justify-center font-serif text-[1.42rem] italic leading-snug sm:min-h-[3.9em] sm:text-[clamp(1.5rem,3.4vw,2.3rem)]">
          {quotes[index][0]}
        </blockquote>
        <figcaption className="mt-4 text-[0.92rem] text-muted">{quotes[index][1]}</figcaption>
        <div className="mt-5 flex justify-center gap-2">
          {quotes.map((_, i) => (
            <button key={i} type="button" aria-label={`Show testimonial ${i + 1}`} onClick={() => go(i)}
              className={`h-3 w-3 rounded-full transition duration-300 sm:h-[9px] sm:w-[9px] ${index === i ? 'scale-125 bg-pine' : 'bg-[#cfc3ab]'}`} />
          ))}
        </div>
      </Reveal>
      <button type="button" aria-label="Next testimonial" onClick={() => go(index + 1)}
        className="hidden h-[50px] w-[50px] shrink-0 place-items-center rounded-full border-[1.5px] border-ink text-lg transition duration-300 hover:bg-ink hover:text-cream active:scale-95 min-[641px]:grid">→</button>
    </section>
  );
}
