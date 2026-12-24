import Reveal from './Reveal.jsx';
import { SectionHead, sectionCls } from './Sections.jsx';
import { img, team } from '../data.js';

export default function Team() {
  return (
    <section id="team" className={sectionCls}>
      <SectionHead eyebrow="The studio"
        title={<>Small team.<br /><em className="text-pine-light">Senior hands only.</em></>}
        sub="No hand-offs to juniors you have never met. The people in the pitch are the people doing the work." />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {team.map((m, i) => (
          <Reveal key={m.name} as="article" delay={i * 90}
            className="group min-w-0 rounded-[22px] border border-line bg-paper p-4 transition duration-300 hover:-translate-y-1.5 hover:shadow-card sm:p-5">
            <div className={`photo relative mb-5 h-[238px] overflow-hidden rounded-2xl bg-gradient-to-br sm:h-[210px] ${m.cls}`}>
              <img src={img(m.photo)} alt={`Portrait of ${m.name}`} width="700" height="820"
                loading="lazy" decoding="async"
                className="absolute inset-0 h-full w-full object-cover object-[center_16%] transition duration-500 group-hover:scale-105" />
            </div>
            <h3 className="font-serif text-[1.3rem] font-semibold">{m.name}</h3>
            <p className="mb-2 mt-1 text-[0.8rem] font-bold uppercase tracking-[0.1em] text-gold">{m.role}</p>
            <p className="text-[0.93rem] text-muted">{m.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
