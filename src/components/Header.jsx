import { useEffect, useState } from 'react';

const links = [['Services', '#services'], ['Work', '#work'], ['Team', '#team'], ['Insights', '#insights']];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <>
      <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 bg-pine px-3 py-2 text-center text-[0.78rem] tracking-wide text-[#e9f2ec] sm:text-[0.82rem]">
        <span>Now booking Q3 launch partnerships</span>
        <a href="#contact" className="font-semibold text-gold-pale hover:underline hover:underline-offset-4">Start a conversation →</a>
      </div>
      <header className={`sticky top-0 z-50 flex items-center justify-between gap-4 border-b border-line bg-cream/90 px-4 backdrop-blur-md transition-all duration-300 sm:px-6 lg:px-16 ${scrolled ? 'py-2.5 shadow-[0_14px_34px_rgba(50,45,25,.12)]' : 'py-4'}`}>
        <a href="#top" aria-label="Harlow and Verse home" className="font-serif text-[1.32rem] font-semibold leading-none tracking-tight sm:text-[1.55rem]">
          Harlow <em className="text-gold">&amp;</em> Verse
        </a>
        <button type="button" aria-expanded={open} aria-controls="mainNav" aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)} className="p-2 md:hidden">
          <span className={`block h-0.5 w-[26px] bg-ink transition-transform duration-300 ${open ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`my-1.5 block h-0.5 w-[26px] bg-ink transition-opacity duration-300 ${open ? 'opacity-0' : ''}`} />
          <span className={`block h-0.5 w-[26px] bg-ink transition-transform duration-300 ${open ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
        <nav id="mainNav" className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full max-h-[calc(100dvh-72px)] flex-col items-start gap-4 overflow-y-auto border-b border-line bg-paper px-5 py-5 text-[0.95rem] font-medium shadow-[0_30px_50px_rgba(0,0,0,.1)] md:static md:flex md:max-h-none md:flex-row md:items-center md:gap-8 md:overflow-visible md:border-0 md:bg-transparent md:p-0 md:shadow-none`}>
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="nav-link">{label}</a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="btn btn-dark px-5 py-2.5 text-sm">Book a call</a>
        </nav>
      </header>
    </>
  );
}
