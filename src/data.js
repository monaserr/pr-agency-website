// Photos are bundled locally in public/images (see README for credits).
export const img = (name) => `images/${name}`;

export const logos = [
  { name: 'VELORA' }, { name: 'Aurelle', serif: true }, { name: 'KINDRED ✦' },
  { name: 'Novara Hotels', serif: true }, { name: 'BLOOMLINE' }, { name: 'Castellan', serif: true },
  { name: 'ORIEL°' }, { name: 'MERIDIAN LABS' },
];

export const services = [
  { icon: '◉', title: 'Media Relations', body: 'Press office, pitching and journalist relationships that keep your name in the right conversations, week after week.', list: ['Press releases & kits', 'Editor outreach', 'Interview coaching'] },
  { icon: '✦', title: 'Launches & Events', body: 'Openings, previews and pop-ups designed to be photographed, quoted and remembered long after the lights go down.', list: ['Guest list curation', 'Experience design', 'Creator invites'] },
  { icon: '❧', title: 'Brand Storytelling', body: 'Positioning, messaging and founder narratives that give every headline a reason to care about you — not just your product.', list: ['Message house', 'Founder profiling', 'Thought leadership'] },
  { icon: '◎', title: 'Reputation & Crisis', body: 'Calm, prepared counsel when the story turns. Scenario plans, holding statements and a steady hand on the day.', list: ['Risk audits', 'Media training', '24-hour response'] },
  { icon: '✎', title: 'Content & Social', body: 'Editorial calendars and social storytelling that carry the campaign between headlines and keep audiences close.', list: ['Editorial planning', 'Copywriting', 'Community voice'] },
  { icon: '⬢', title: 'Partnerships', body: 'Collaborations with venues, festivals and like-minded brands that put you in front of audiences you could never buy.', list: ['Partner matching', 'Sponsorship value', 'Co-created moments'] },
];

export const stats = [
  { target: 480, suffix: '+', label: 'stories placed since 2016' },
  { target: 96, suffix: '%', label: 'of clients return for a second season' },
  { target: 38, suffix: 'M', label: 'combined audience reached last year' },
  { target: 14, suffix: '', label: 'industry awards & shortlists' },
];

export const cases = [
  { tab: 'Hospitality', cls: 'from-pine-light to-pine-deep', photo: 'case-hospitality.jpg',
    alt: 'Hotel pool terrace with loungers at dusk', visual: 'Novara Hotels', tag: 'Hospitality · Launch',
    title: 'A hotel opening the whole city queued for',
    body: 'Novara had twelve weeks to opening and no local profile. We built the story around the building’s past life as a printing house, seeded previews with culture editors first, and turned opening weekend into a three-day story arc instead of a single announcement.',
    results: [['142', 'placements in launch week'], ['3.1×', 'opening-month bookings vs forecast'], ['18', 'feature-length profiles']] },
  { tab: 'Consumer', cls: 'from-[#c97b4a] to-[#7c3f21]', photo: 'case-consumer.jpg',
    alt: 'A lit home-fragrance candle beside fairy lights', visual: 'Bloomline', tag: 'Consumer · Campaign',
    title: 'From shelf product to weekend ritual',
    body: 'Bloomline’s home-fragrance line was well made and invisible. We repositioned it around slow Sunday mornings, paired it with independent bookshops for in-store moments, and gave creators a ritual to film rather than a product to unbox.',
    results: [['+64%', 'direct sales in one quarter'], ['2.4M', 'organic video views'], ['27', 'retail partners joined']] },
  { tab: 'Culture', cls: 'from-[#4a5d8a] to-[#232f4d]', photo: 'case-culture.jpg',
    alt: 'A crowd gathered in a grand arched exhibition hall', visual: 'Oriel° Biennale', tag: 'Culture · Season',
    title: 'Selling out a first-year arts biennale',
    body: 'A brand-new biennale with no track record needed credibility fast. We led with the artists’ own stories, placed long-form interviews ahead of listings, and kept a weekly drumbeat of smaller announcements so the season never went quiet.',
    results: [['Sold out', 'opening weekend'], ['91', 'pieces of coverage'], ['40%', 'of visitors under 30']] },
];

export const quotes = [
  ['“They didn’t just get us coverage — they gave us a story our whole team could tell. Bookings followed.”', 'Amira Nasser, General Manager, Novara Hotels'],
  ['“The calmest launch week we have ever had. Every editor already knew why we mattered before we opened.”', 'Jonas Lindqvist, Founder, Bloomline'],
  ['“Senior people, honest reporting, and ideas we would never have reached on our own. Our second season was an easy yes.”', 'Clara Osei, Director, Oriel° Biennale'],
];

export const team = [
  { name: 'Elena Harlow', role: 'Founder · Strategy', photo: 'team-elena.jpg', cls: 'from-pine-light to-pine-deep', body: 'Former culture editor. Sets the narrative and still writes the first pitch herself.' },
  { name: 'Marcus Verse', role: 'Founder · Media', photo: 'team-marcus.jpg', cls: 'from-gold to-gold-dark', body: 'Knows every weekend editor by first name — and exactly what they need by Thursday.' },
  { name: 'Sofia Reyes', role: 'Events Director', photo: 'team-sofia.jpg', cls: 'from-[#a85d3f] to-[#6e3822]', body: 'Turns openings into evenings people describe to friends who were not there.' },
  { name: 'Daniel Okafor', role: 'Content Lead', photo: 'team-daniel.jpg', cls: 'from-[#4a5d8a] to-[#26334f]', body: 'Builds the editorial engine that keeps a campaign alive between headlines.' },
];

export const insights = [
  { tag: 'Strategy', photo: 'insight-strategy.jpg', alt: 'Hands sketching a campaign plan beside laptops',
    title: 'Why your launch needs a second story',
    body: 'The opening gets the photo. The follow-up angle gets the feature. Here is how we plan both before day one.' },
  { tag: 'Media', photo: 'insight-media.jpg', alt: 'A stack of folded newspapers',
    title: 'What editors actually open on a Monday',
    body: 'Subject lines, timing and the three-line pitch format our team swears by — with examples that worked.' },
  { tag: 'Reputation', photo: 'insight-reputation.jpg', alt: 'A microphone in front of a blurred audience',
    title: 'The holding statement, written before you need it',
    body: 'A calm hour of preparation beats a frantic night of drafting. A short guide to getting ready.' },
];

export const faqs = [
  ['How quickly can a campaign start?', 'Most engagements kick off within two weeks. For launches with a fixed date, we recommend booking a season ahead so editors can plan around you.'],
  ['Do you work on retainer or by project?', 'Both. Retainers suit brands that need a year-round press office; project sprints suit openings, seasons and one-off announcements.'],
  ['Can you guarantee coverage?', 'No honest agency can. What we guarantee is a sharp story, the right list, and reporting you can actually read — placements, reach and sentiment, every month.'],
];

export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
