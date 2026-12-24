import { useState } from 'react';
import Reveal from './Reveal.jsx';
import { SectionHead, sectionCls } from './Sections.jsx';
import { faqs, img, insights } from '../data.js';

export default function Insights() {
  const [openFaq, setOpenFaq] = useState(-1);
  return (
    <section id="insights" className={sectionCls}>
      <SectionHead eyebrow="Insights" title={<>Notes from<br /><em className="text-pine-light">the press office.</em></>} />
      <div className="mb-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {insights.map((post, i) => (
          <Reveal key={post.title} as="a" href="#insights" delay={i * 90}
            className="group block min-w-0 overflow-hidden rounded-[22px] border border-line bg-paper transition duration-300 hover:-translate-y-1.5 hover:shadow-card">
            <span className="photo block aspect-[16/10] overflow-hidden">
              <img src={img(post.photo)} alt={post.alt} width="900" height="600" loading="lazy" decoding="async"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.06]" />
            </span>
            <span className="block p-6 sm:p-8">
              <span className="tag">{post.tag}</span>
              <h3 className="mb-2.5 font-serif text-[1.45rem] font-semibold leading-tight">{post.title}</h3>
              <p className="text-[0.95rem] text-muted">{post.body}</p>
              <span className="mt-5 inline-block text-[0.9rem] font-bold text-pine-light transition duration-300 group-hover:translate-x-1.5 group-hover:text-gold">Read note →</span>
            </span>
          </Reveal>
        ))}
      </div>

      <Reveal className="max-w-[820px]">
        <h3 className="mb-5 font-serif text-[1.7rem] font-semibold">Common questions</h3>
        {faqs.map(([q, a], i) => {
          const open = openFaq === i;
          return (
            <div key={q} className={`border-t border-line ${i === faqs.length - 1 ? 'border-b' : ''}`}>
              <button type="button" aria-expanded={open} onClick={() => setOpenFaq(open ? -1 : i)}
                className="flex w-full items-center justify-between gap-4 py-[1.15rem] text-left text-[0.95rem] font-semibold sm:text-base">
                {q}
                <span className={`shrink-0 text-[1.4rem] leading-none text-gold transition-transform duration-300 ${open ? 'rotate-45' : ''}`}>+</span>
              </button>
              <div className="grid transition-[grid-template-rows] duration-300" style={{ gridTemplateRows: open ? '1fr' : '0fr' }}>
                <div className="overflow-hidden"><p className="pb-5 text-muted">{a}</p></div>
              </div>
            </div>
          );
        })}
      </Reveal>
    </section>
  );
}
