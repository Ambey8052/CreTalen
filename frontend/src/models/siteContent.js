// Model: the page's fixed content. Views render it; nothing here knows about markup.
export const BRAND = {
  name: 'CreTalen',
  logo: '/img/cretalent-logo.png',
  logoSize: { width: 1328, height: 384 },
  mainAction: 'Book a creator call',
  mainActionHref: '#book',
};

export const NAV_LINKS = [
  { label: 'Studios', href: '#studio' },
  { label: 'Live', href: '#live' },
  { label: 'Process', href: '#how' },
];

export const NAV_MENU_CARDS = [
  { href: '#deals', title: 'Brand deals', line: 'Pitched, signed and invoiced for you', img: '/img/brand-pr-package.jpg', alt: "A creator holds up a brand's PR pouch in front of a lit mirror, skincare products on the table" },
  { href: '#content', title: 'Content repurposing', line: 'Long videos cut into Reels and Shorts', img: '/img/creator-editing-stats.jpg', alt: 'A creator at a laptop showing follower and view charts, a camera with a microphone beside her' },
  { href: '#money', title: 'Tax and contract desk', line: 'GST, TDS and contract review', img: '/img/creator-campaign-planning.jpg', alt: 'A smiling creator writes in a notebook beside a laptop showing a campaign dashboard' },
];

export const HERO = {
  title: 'Talent management for creators',
  lead: 'For influencers with 10k to 100k followers: we pitch brands, close the deals, cut your long videos into Reels and file your GST, so your days go to filming.',
  secondary: { label: 'See the services', href: '#deals' },
  img: '/img/ring-light-recording.jpg',
  alt: 'A creator laughs and waves at her phone on a tripod, framed by a glowing ring light',
};

export const DEALS = {
  title: 'Brand deal services',
  intro: 'Most mid-size creators lose deals because nobody pitches, negotiates or chases the invoice. That is our job.',
  rows: [
    { name: 'Brand deal closing', line: 'We pitch brands for you, agree the fee and follow up until the money lands.', value: 'Commission' },
    { name: 'Paid local shoutouts', line: 'Cafes, salons and clinics near you that pay cash for a post, in place of free products.', value: 'Commission' },
    { name: 'Digital products', line: 'We build your e-book, template or paid community, with the payment page.', value: 'Revenue split 50/50' },
  ],
  img: '/img/brand-kit-beauty.jpg',
  alt: 'A smiling creator holds a pink branded beauty kit made for her collaboration',
};

export const CONTENT = {
  title: 'One long video becomes a week of Reels',
  intro: 'You film one YouTube video or podcast. We cut it into vertical clips, write the captions and dub it for new audiences.',
  rows: [
    { name: 'Reels and Shorts', value: 'Cut and captioned' },
    { name: 'Regional dubbing', value: 'Hindi, Tamil, Spanish' },
    { name: 'Billing', value: 'One monthly fee' },
  ],
  diagram: {
    layout: 'hub',
    alt: 'One long video goes out as Instagram Reels, YouTube Shorts, Facebook and LinkedIn clips, plus Hindi and Tamil dubs.',
    ground: 'none',
    motion: { pulse: 'none' },
    center: { label: 'Your long video', icon: 'ui:film' },
    spokes: [
      { label: 'Instagram Reels', icon: 'si:instagram' },
      { label: 'YouTube Shorts', icon: 'si:youtube' },
      { label: 'Facebook', icon: 'si:facebook' },
      { label: 'LinkedIn', icon: 'linkedin' },
      { label: 'Hindi dub', icon: 'ui:captions' },
      { label: 'Tamil dub', icon: 'ui:captions' },
    ],
  },
};

export const STUDIO = {
  title: 'Studios and gear by the hour',
  intro: 'Soundproofed set corners for a podcast desk, a living room or a product table, plus lenses, props and outfits rented for one shoot.',
  photos: [
    { img: '/img/creator-live-selling.jpg', alt: 'A creator presents clothes to a phone on a tripod in a bright studio with a clothing rail' },
    { img: '/img/unboxing-shoot.jpg', alt: 'A creator opens a product box while several phones film her from every side' },
  ],
};

export const LIVE = {
  title: 'Live contests and collab events.',
  titleMuted: 'Join one this month.',
  intro: 'Reserve a spot through the booking form and we write back with the details.',
  action: 'Reserve a spot',
};

export const MONEY = {
  title: 'A tax and contract desk for creators',
  intro: 'Brand income brings GST, TDS and advance tax with it. Our partner chartered accountant files them and reads every contract before you sign.',
  rows: [
    { name: 'GST and TDS filing', value: 'Monthly package' },
    { name: 'Advance tax', value: 'Planned each quarter' },
    { name: 'Contract review', value: 'Before you sign' },
  ],
  img: '/img/creator-campaign-planning.jpg',
  alt: 'A smiling creator writes in a notebook beside a laptop showing a campaign dashboard',
};

export const FAQ = {
  title: 'Questions from creators',
  intro: 'Something else on your mind? Ask it on the call.',
  link: 'Send us your question',
  items: [
    { q: 'Which creators is CreTalen for?', a: 'Creators with 10k to 100k followers who earn from their page but have no manager, editor or accountant yet.' },
    { q: 'What do the services cost?', a: 'A commission on each brand deal we close, a monthly fee for editing and the tax desk, and a 50/50 split on digital products.' },
    { q: 'Is barter a paid deal for creators?', a: 'It is barter, and it does not pay rent. We look for brands and local businesses that pay in cash.' },
    { q: 'Which languages can creators dub into?', a: 'Hindi, Tamil and Spanish to start, voiced with AI tools.' },
    { q: 'Can brands book CreTalen too?', a: 'Yes. Brands and local businesses that want to pay creators can write to us through the same form.' },
  ],
};

export const PROCESS = {
  title: 'Three steps from call to first deal',
  steps: [
    { title: 'A first call about your page', text: 'Tell us which part of running your page you would pay to hand off. Your answer picks the service.', img: '/img/creator-analytics-desk.jpg', alt: 'A creator at his desk studies an engagement dashboard and a content calendar on his laptop', w: 1125, h: 733 },
    { title: 'Fees for each service', text: 'A commission on brand deals, a monthly fee for editing and the tax desk, a 50/50 split on digital products.', img: '/img/content-calendar-desk.jpg', alt: 'A creator works on a social media dashboard with her posting calendar and analytics pinned around her', w: 1122, h: 727 },
    { title: 'Creator approval before anything goes out', text: 'Pitches, edits and filings come to you for a yes before they go out. You keep filming.', img: '/img/creator-editing-stats.jpg', alt: 'A creator at a laptop showing follower and view charts, a camera with a microphone beside her', w: 1335, h: 726 },
  ],
};

export const BOOKING = {
  title: 'Book a creator call',
  intro: 'Tell us your page and what eats your week. We write back with a time for the call.',
  platformsLabel: 'For creators on',
  platforms: [
    { name: 'Instagram', icon: '/assets/icons/instagram.svg' },
    { name: 'YouTube', icon: '/assets/icons/youtube.svg' },
    { name: 'Facebook', icon: '/assets/icons/facebook.svg' },
    { name: 'LinkedIn', icon: '/assets/icons/linkedin.svg' },
  ],
  img: '/img/brand-pr-package.jpg',
  alt: "A creator holds up a brand's PR pouch in front of a lit mirror, skincare products on the table",
  sent: 'Your creator call request is in. We will write back with a time.',
};

export const CLOSING = {
  title: 'Hand off the work around your content',
  line: 'Brand deals, edits, tax and studios, booked through one call.',
  lede: 'Talent management and back-office services for working creators.',
  columns: [
    { title: 'Services', links: [{ label: 'Brand deals', href: '#deals' }, { label: 'Repurposing', href: '#content' }, { label: 'Tax desk', href: '#money' }] },
    { title: 'Studios', links: [{ label: 'Studios and gear', href: '#studio' }, { label: 'Live events', href: '#live' }] },
    { title: 'Company', links: [{ label: 'Process', href: '#how' }, { label: 'Questions', href: '#faq' }] },
  ],
};
