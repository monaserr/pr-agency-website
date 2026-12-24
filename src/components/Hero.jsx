import { useRef } from 'react';
import { img, reducedMotion, team } from '../data.js';

export default function Hero() {
  const artRef = useRef(null);

  // Gentle mouse parallax (fine pointers, motion allowed only), driven by CSS vars.
  const onMove = (e) => {
    const el = artRef.current;
    if (!el || reducedMotion() || !window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    el.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };
  const onLeave = () => {
    const el = artRef.current;
    if (el) { el.style.setProperty('--px', 0); el.style.setProperty('--py', 0); }
  };

  return (
    <section className="mx-auto grid max-w-[1400px] items-center gap-9 px-[1.1rem] pb-11 pt-9 sm:px-6 md:gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-16 lg:px-16 lg:pb-16 lg:pt-20 xl:gap-20">
      <div className="hero-copy min-w-0">
        <p className="eyebrow">Public relations · Brand storytelling · Reputation</p>
        <h1 className="font-serif text-[clamp(2.45rem,11.5vw,3rem)] font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-[clamp(3.4rem,6.2vw,5.6rem)]">
          Stories people<br /><em className="text-pine-light">remember.</em><br />
          Coverage brands<br /><span className="gold-underline">earn.</span>
        </h1>
        <p className="mt-6 max-w-[34rem] text-[1.04rem] leading-relaxed text-muted sm:text-lg">
          We help founders, hotels, cultural institutions and consumer brands turn a clear
          point of view into headlines, invitations and lasting trust.
        </p>
        <div className="mt-8 flex flex-wrap gap-3.5">
          <a href="#work" className="btn btn-dark flex-1 px-4 text-center min-[480px]:flex-none min-[480px]:px-7">See our work</a>
          <a href="#services" className="btn btn-ghost flex-1 px-4 text-center min-[480px]:flex-none min-[480px]:px-7">Explore services</a>
        </div>
        <div className="mt-9 flex items-start gap-4 text-sm text-muted sm:items-center">
          <div className="flex shrink-0" aria-hidden="true">
            {team.slice(0, 3).map((m, i) => (
              <img key={m.name} src={img(m.photo)} alt="" width="42" height="42"
                className={`h-[42px] w-[42px] rounded-full border-[2.5px] border-cream bg-blush object-cover object-[center_18%] ${i ? '-ml-2.5' : ''}`} />
            ))}
            <span className="-ml-2.5 grid h-[42px] w-[42px] place-items-center rounded-full border-[2.5px] border-cream bg-ink text-xs font-bold text-white">+</span>
          </div>
          <p><strong className="text-ink">Trusted by growing teams</strong><br />across hospitality, retail &amp; culture</p>
        </div>
      </div>

      <div ref={artRef} onMouseMove={onMove} onMouseLeave={onLeave}
        className="hero-art relative mx-auto min-h-[398px] w-full min-w-0 max-w-[560px] min-[400px]:min-h-[430px] md:min-h-[470px] lg:max-w-none lg:min-h-[520px]">
        <div className="photo parallax-arch absolute inset-y-0 left-[2%] right-[2%] overflow-hidden rounded-b-[28px] rounded-t-[999px] shadow-arch sm:left-[4%] sm:right-[8%]">
          <img src={img('hero-team.jpg')} width="1200" height="800" fetchPriority="high"
            alt="The Harlow and Verse team planning a campaign around a table with laptops and sticky notes"
            className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-[rgba(20,30,24,.08)] via-[rgba(20,30,24,.18)] to-[rgba(20,30,24,.66)]" />
          <p className="absolute inset-x-0 bottom-[9.6rem] pl-[14%] pr-4 text-center sm:pl-[18%] font-serif text-[1.32rem] italic leading-snug text-white [text-shadow:0_2px_18px_rgba(0,0,0,.45)] sm:text-[1.7rem] lg:bottom-[12rem]">
            “The launch everyone<br />was talking about.”
          </p>
          <p className="absolute inset-x-0 bottom-[8.5rem] hidden pl-[42%] text-left sm:block text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-gold-pale [text-shadow:0_1px_10px_rgba(0,0,0,.5)] lg:bottom-[10.9rem]">
            — Campaign recap, Spring 2026
          </p>
        </div>

        <figure className="parallax-press absolute bottom-[1%] left-0 z-[3] w-[44%] max-w-[238px] -rotate-[3.5deg] rounded-[14px] border border-line bg-paper p-2 pb-1 shadow-float sm:left-[-3%]">
          <img src={img('hero-press.jpg')} width="700" height="467"
            alt="A reader holding up a broadsheet newspaper"
            className="aspect-[3/2] w-full rounded-[9px] object-cover" />
          <figcaption className="py-1 text-center font-serif text-sm italic text-muted">Weekend edition</figcaption>
        </figure>

        <div className="float-card parallax-card-a absolute bottom-[5%] right-0 z-[3] flex items-center gap-3 rounded-[18px] border border-line bg-paper px-4 py-3.5 shadow-float sm:right-[1%] sm:bottom-[7%] sm:px-5 sm:py-4">
          <strong className="font-serif text-[1.25rem] leading-none sm:text-[1.5rem]">142</strong>
          <span className="text-[0.78rem] leading-tight text-muted sm:text-[0.8rem]">media placements<br />in one launch week</span>
        </div>

        <div className="float-card float-delay parallax-card-b absolute right-0 top-[9%] z-[3] flex max-w-[66%] items-center gap-3 rounded-[18px] border border-line bg-paper px-4 py-3.5 shadow-float sm:top-[12%] sm:px-5 sm:py-4">
          <span className="live-dot" />
          <div>
            <strong className="block text-[0.95rem] leading-tight sm:text-[1.05rem]">Front page</strong>
            <span className="text-[0.74rem] text-muted sm:text-[0.8rem]">Weekend culture section</span>
          </div>
        </div>

        <div className="stamp parallax-stamp absolute left-0 top-[2%] z-[3] grid h-[76px] w-[76px] place-items-center rounded-full border-[1.5px] border-dashed border-gold bg-cream/90 text-center text-[0.62rem] font-bold tracking-[0.18em] text-gold-dark sm:left-[2%] sm:top-[4%] sm:h-[92px] sm:w-[92px] sm:text-[0.68rem]">
          EST.<br />2016<br />· H&amp;V ·
        </div>
      </div>
    </section>
  );
}
