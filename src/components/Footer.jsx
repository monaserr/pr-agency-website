export default function Footer() {
  return (
    <footer className="flex flex-col flex-wrap items-center justify-center gap-5 border-t border-line px-[1.1rem] py-8 text-center text-[0.9rem] text-muted sm:px-6 lg:flex-row lg:justify-between lg:gap-4 lg:px-16 lg:text-[0.82rem] lg:text-left">
      <a href="#top" className="shrink-0 font-serif text-[1.55rem] font-semibold leading-none text-ink lg:text-[1.35rem]">
        Harlow <em className="text-gold">&amp;</em> Verse
      </a>
      <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 lg:gap-x-5 font-medium text-ink">
        {[['Services', '#services'], ['Work', '#work'], ['Team', '#team'], ['Insights', '#insights'], ['Contact', '#contact']].map(([label, href]) => (
          <a key={href} href={href} className="hover:text-pine-light">{label}</a>
        ))}
      </nav>
      <p>© {new Date().getFullYear()} Harlow &amp; Verse Studio. Crafted with care in Cairo.</p>
      <p className="font-serif text-base italic">
        Powered by{' '}
        <a href="https://www.linkedin.com/in/mohamed-nasser-9588a533b" target="_blank" rel="noopener"
          className="font-sans font-bold not-italic tracking-[0.16em] text-gold-dark underline decoration-gold decoration-[1.5px] underline-offset-[5px] transition-colors hover:text-pine-light">
          MNX
        </a>
      </p>
      <button type="button" aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}
        className="rounded-full border-[1.5px] border-ink px-4 py-2 text-[0.85rem] font-semibold text-ink transition hover:bg-ink hover:text-cream">
        ↑ Top
      </button>
    </footer>
  );
}
