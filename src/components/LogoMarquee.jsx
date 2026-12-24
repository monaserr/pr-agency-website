import { logos } from '../data.js';

export default function LogoMarquee() {
  const row = (hidden) => (
    <div className="flex shrink-0 items-center gap-11 pr-11 sm:gap-[4.5rem] sm:pr-[4.5rem]" aria-hidden={hidden || undefined}>
      {logos.map((l) => (
        <span key={l.name}
          className={`whitespace-nowrap font-bold text-[#8b968e] transition-colors duration-300 hover:text-pine ${l.serif ? 'font-serif text-[1.3rem] italic sm:text-[1.6rem]' : 'text-[1.08rem] tracking-[0.14em] sm:text-[1.35rem]'}`}>
          {l.name}
        </span>
      ))}
    </div>
  );
  return (
    <section aria-label="Client wordmarks" className="border-y border-line bg-paper py-8 sm:py-9">
      <p className="mb-5 px-4 text-center text-[0.72rem] font-bold uppercase tracking-[0.2em] text-muted sm:tracking-[0.24em]">
        Selected partners &amp; past collaborators
      </p>
      <div className="marquee-mask overflow-hidden">
        <div className="marquee-track flex w-max">
          {row(false)}{row(true)}
        </div>
      </div>
    </section>
  );
}
