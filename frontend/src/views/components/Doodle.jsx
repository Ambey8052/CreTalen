// Hand-drawn event doodles: ink lines with the brand purple on one part.
const LABELS = {
  reel: 'A sketch of a phone playing a Reel beside a trophy and sparkles',
  shop: 'A sketch of a small cafe front with a speech bubble showing a rupee sign',
  studio: 'A sketch of a ring light around a phone on a tripod, with a clock showing three hours',
  dub: 'A sketch of a microphone with speech bubbles saying hello in Hindi and Tamil',
};

const acc = 'tw:stroke-brand';

function Drawing({ name }) {
  switch (name) {
    case 'reel':
      return (
        <>
          <path d="M70 18h40c6 0 9 3 9 9v88c0 6-3 9-9 9H70c-6 0-9-3-9-9V27c0-6 3-9 9-9z" />
          <path d="M83 52l26 16-26 16z" className={acc} />
          <path d="M82 112h16" />
          <path d="M150 50h40v12c0 14-9 24-20 24s-20-10-20-24z" className={acc} />
          <path d="M150 56c-10 0-12 14 2 16M190 56c10 0 12 14-2 16M170 86v16M156 108h28" />
          <path d="M200 22l3 8 8 3-8 3-3 8-3-8-8-3 8-3zM40 40l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" />
        </>
      );
    case 'shop':
      return (
        <>
          <path d="M40 60l10-28h110l10 28" />
          <path d="M40 60c0 8 14 8 14 0 0 8 14 8 14 0 0 8 14 8 14 0 0 8 14 8 14 0 0 8 14 8 14 0 0 8 14 8 14 0 0 8 14 8 14 0" className={acc} />
          <path d="M48 70v54h114V70M70 124V92h26v32" />
          <path d="M112 90h32v20h-32zM120 110v14" />
          <path d="M182 22h40c4 0 6 2 6 6v24c0 4-2 6-6 6h-24l-12 12v-12h-4c-4 0-6-2-6-6V28c0-4 2-6 6-6z" className={acc} />
          <path d="M196 30h14M196 37h14M196 37c10 0 10 10 0 10l12 8" />
        </>
      );
    case 'studio':
      return (
        <>
          <circle cx="100" cy="62" r="44" className={acc} />
          <circle cx="100" cy="62" r="34" />
          <path d="M90 44h20c3 0 4 1 4 4v28c0 3-1 4-4 4H90c-3 0-4-1-4-4V48c0-3 1-4 4-4z" />
          <path d="M100 106v18M100 124l-18 10M100 124l18 10" />
          <circle cx="190" cy="56" r="26" />
          <path d="M190 40v16l10 8" />
          <path d="M174 96h32" />
          <path d="M178 104h24" className={acc} />
        </>
      );
    case 'dub':
      return (
        <>
          <path d="M98 30c0-8 6-14 14-14s14 6 14 14v28c0 8-6 14-14 14s-14-6-14-14z" className={acc} />
          <path d="M88 54c0 14 10 26 24 26s24-12 24-26M112 80v24M96 104h32" />
          <path d="M20 26h56c4 0 6 2 6 6v20c0 4-2 6-6 6H44l-10 10V58H20c-4 0-6-2-6-6V32c0-4 2-6 6-6z" />
          <path d="M150 74h70c4 0 6 2 6 6v20c0 4-2 6-6 6h-8v10l-10-10h-52c-4 0-6-2-6-6V80c0-4 2-6 6-6z" />
          <text x="48" y="48" textAnchor="middle" fontSize="15" fill="currentColor" stroke="none" fontFamily="sans-serif">नमस्ते</text>
          <text x="185" y="96" textAnchor="middle" fontSize="13" fill="currentColor" stroke="none" fontFamily="sans-serif">வணக்கம்</text>
        </>
      );
    default:
      return null;
  }
}

export default function Doodle({ name }) {
  return (
    <div
      role="img"
      aria-label={LABELS[name] || 'A sketch of the event'}
      className="tw:grid tw:place-items-center tw:h-[220px] tw:max-lg:h-[110px] tw:max-sm:h-[200px] tw:p-4 tw:max-sm:p-2 tw:bg-[var(--bg)] tw:text-[var(--ink)] tw:rounded-[var(--r-md)]"
    >
      <svg viewBox="0 0 240 140" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="tw:w-full tw:h-full">
        <Drawing name={name} />
      </svg>
    </div>
  );
}
