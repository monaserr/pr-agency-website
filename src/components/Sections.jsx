import Reveal from './Reveal.jsx';

export function SectionHead({ eyebrow, title, sub }) {
  return (
    <Reveal className="mb-9 max-w-[46rem] sm:mb-12">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="font-serif text-[clamp(2.05rem,5vw,4rem)] font-semibold leading-[1.05] tracking-tight">{title}</h2>
      {sub && <p className="mt-4 text-[1.05rem] text-muted">{sub}</p>}
    </Reveal>
  );
}

export const sectionCls = 'mx-auto max-w-[1400px] px-[1.1rem] py-14 sm:px-6 sm:py-20 lg:px-16 lg:py-28';
