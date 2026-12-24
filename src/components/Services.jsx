import Reveal from './Reveal.jsx';
import { SectionHead, sectionCls } from './Sections.jsx';
import { services } from '../data.js';

export default function Services() {
  return (
    <section id="services" className={sectionCls}>
      <SectionHead eyebrow="What we do"
        title={<>Everything your story needs,<br /><em className="text-pine-light">under one roof.</em></>}
        sub="Pick a single sprint or hand us the whole narrative. Every engagement starts with listening — then we build the angles editors actually want." />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <Reveal key={s.title} as="article" delay={(i % 3) * 90}
            className="group relative min-w-0 rounded-[22px] border border-line bg-paper p-6 transition duration-300 hover:-translate-y-1.5 hover:border-[#cdbd9d] hover:shadow-card sm:p-8">
            <span className="absolute right-6 top-5 font-serif text-lg italic text-gold">{String(i + 1).padStart(2, '0')}</span>
            <div className="mb-5 grid h-14 w-14 place-items-center rounded-[18px] bg-blush text-2xl text-pine transition duration-300 group-hover:-rotate-[7deg] group-hover:scale-110 group-hover:bg-pine group-hover:text-cream">{s.icon}</div>
            <h3 className="mb-2.5 font-serif text-[1.45rem] font-semibold leading-tight">{s.title}</h3>
            <p className="text-[0.96rem] text-muted">{s.body}</p>
            <ul className="mt-4 border-t border-dashed border-line pt-4">
              {s.list.map((li) => (
                <li key={li} className="py-0.5 text-[0.88rem] font-medium"><span className="text-gold">— </span>{li}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
