import { useState } from 'react';
import Reveal from './Reveal.jsx';
import { img } from '../data.js';

const fieldCls = 'w-full rounded-xl border border-white/25 bg-white/95 px-4 py-3.5 text-base text-ink outline-none transition focus:outline focus:outline-[3px] focus:outline-gold';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', type: 'A new brand or venue', message: '' });
  const [msg, setMsg] = useState({ text: '', ok: false });
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();
    if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMsg({ text: 'Please add your name, a valid email and a few words about your story.', ok: false });
      return;
    }
    setMsg({ text: `Thank you, ${name.split(' ')[0]} — your enquiry is in. We reply within two working days.`, ok: true });
    setForm({ name: '', email: '', type: 'A new brand or venue', message: '' });
  };

  return (
    <section id="contact" className="grid gap-9 bg-pine px-[1.1rem] py-14 text-[#eef5f0] sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-20 lg:px-16 lg:py-28">
      <Reveal className="min-w-0">
        <p className="eyebrow !text-gold-pale">Say hello</p>
        <h2 className="font-serif text-[clamp(2.05rem,5vw,4rem)] font-semibold leading-[1.05] tracking-tight">
          Have a story<br /><em className="text-gold-pale">worth telling?</em>
        </h2>
        <p className="mt-5 max-w-[30rem] opacity-90">
          Tell us where you are and where you want to be seen. We reply within two working
          days with honest first thoughts — no obligation.
        </p>
        <ul className="mt-8 grid gap-2.5 font-medium">
          <li className="[overflow-wrap:anywhere]">✉ hello@harlowandverse.example</li>
          <li>☎ +20 100 000 0000</li>
          <li>⌂ 12 Garden Lane, Cairo</li>
        </ul>
        <figure className="photo mt-9 aspect-[16/9] max-w-[560px] overflow-hidden rounded-[20px] border border-white/20 shadow-[0_24px_48px_rgba(0,0,0,.22)]">
          <img src={img('contact-city.jpg')} alt="A city skyline at dusk" width="1100" height="677"
            loading="lazy" decoding="async" className="h-full w-full object-cover" />
        </figure>
      </Reveal>

      <Reveal as="form" onSubmit={submit} noValidate
        className="grid min-w-0 content-start gap-[1.1rem] rounded-3xl border border-white/15 bg-white/[0.06] p-5 sm:p-8">
        <label className="grid gap-2 text-[0.88rem] font-semibold">Your name
          <input name="name" required placeholder="Jane Smith" autoComplete="name"
            value={form.name} onChange={set('name')} className={fieldCls} />
        </label>
        <label className="grid gap-2 text-[0.88rem] font-semibold">Work email
          <input name="email" type="email" required placeholder="jane@company.com" autoComplete="email"
            value={form.email} onChange={set('email')} className={fieldCls} />
        </label>
        <label className="grid gap-2 text-[0.88rem] font-semibold">What are you launching?
          <select name="type" value={form.type} onChange={set('type')} className={fieldCls}>
            <option>A new brand or venue</option>
            <option>A product or collection</option>
            <option>An event or season</option>
            <option>Reputation support</option>
            <option>Something else</option>
          </select>
        </label>
        <label className="grid gap-2 text-[0.88rem] font-semibold">Tell us the story
          <textarea name="message" rows="4" required placeholder="We are opening… and we want people to feel…"
            value={form.message} onChange={set('message')} className={fieldCls} />
        </label>
        <button type="submit" className="btn w-full border-cream bg-cream text-pine hover:border-gold hover:bg-gold hover:text-white">
          Send enquiry →
        </button>
        <p role="status" className={`min-h-[1.4em] text-[0.92rem] font-semibold ${msg.ok ? 'text-[#a7e8bd]' : 'text-[#ffb4a2]'}`}>{msg.text}</p>
      </Reveal>
    </section>
  );
}
