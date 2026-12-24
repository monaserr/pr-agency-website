import { useState } from 'react';
import { SectionHead, sectionCls } from './Sections.jsx';
import { cases, img } from '../data.js';

export default function Work() {
  const [active, setActive] = useState(0);
  const c = cases[active];
  return (
    <section id="work" className={sectionCls}>
      <SectionHead eyebrow="Selected work" title={<>Recent stories<br /><em className="text-pine-light">we helped tell.</em></>} />
      <div role="tablist" aria-label="Case studies" className="mb-6 flex flex-wrap gap-2 sm:gap-2.5">
        {cases.map((item, i) => (
          <button key={item.tab} type="button" role="tab" aria-selected={active === i}
            onClick={() => setActive(i)}
            className={`rounded-full border-[1.5px] border-ink px-4 py-2 text-[0.88rem] font-semibold transition duration-300 active:scale-95 sm:px-6 sm:py-2.5 sm:text-[0.92rem] ${active === i ? 'bg-ink text-cream' : 'bg-transparent hover:bg-blush'}`}>
            {item.tab}
          </button>
        ))}
      </div>
      <div key={active} className="case-switch grid items-center gap-7 rounded-[22px] border border-line bg-paper p-[1.1rem] sm:rounded-[28px] sm:p-8 lg:grid-cols-[1.1fr_.9fr] lg:gap-12 lg:p-12">
        <div className={`photo relative flex min-h-[252px] min-w-0 items-end overflow-hidden rounded-[20px] bg-gradient-to-br p-5 text-white sm:min-h-[340px] sm:p-6 ${c.cls}`}>
          <img src={img(c.photo)} alt={c.alt} width="1100" height="733" loading="lazy" decoding="async"
            className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/55" />
          <h3 className="relative z-[2] font-serif text-[1.45rem] font-semibold sm:text-[1.8rem]">{c.visual}</h3>
        </div>
        <div className="min-w-0">
          <span className="tag">{c.tag}</span>
          <h3 className="mb-3 font-serif text-[1.62rem] font-semibold leading-tight sm:text-[2rem]">{c.title}</h3>
          <p className="text-muted">{c.body}</p>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
            {c.results.map(([num, label]) => (
              <div key={label} className="min-w-0">
                <strong className="block font-serif text-[1.7rem] font-semibold leading-none text-pine">{num}</strong>
                <span className="mt-1 block text-[0.82rem] text-muted">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
