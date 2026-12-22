import { Card } from '../../components/ui/index.js';

function BranchIcon({ index }) {
  return (
    <svg width="30" height="30" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {index === 0 ? <>
        <path d="M8 5v10a8 8 0 0 0 8 8h8M8 14a8 8 0 0 1 8-8h8M20 2l4 4-4 4M20 19l4 4-4 4" />
        <circle cx="8" cy="5" r="2.5" fill="var(--color-surface)" />
      </> : <>
        <circle cx="16" cy="16" r="10.5" strokeOpacity=".45" />
        <ellipse cx="16" cy="16" rx="14" ry="6" transform="rotate(-35 16 16)" />
        <path d="m16 11 1.5 3.5L21 16l-3.5 1.5L16 21l-1.5-3.5L11 16l3.5-1.5L16 11Z" fill="currentColor" stroke="none" />
        <circle cx="26.5" cy="8.5" r="2" fill="currentColor" stroke="none" />
      </>}
    </svg>
  );
}

export default function AlternativeCard({ alternative, index, name, checked, onChange }) {
  const id = `${name}-${alternative.id}`;
  return (
    <Card as="label" padding="none" className={`event-alternative${checked ? ' event-alternative--selected' : ''}`} htmlFor={id}>
      <input className="sr-only event-alternative__input" id={id} type="radio" name={name} value={alternative.id} checked={checked} onChange={() => onChange(alternative.id)} aria-labelledby={`${id}-title`} aria-describedby={`${id}-description`} />
      <span className="event-alternative__icon"><BranchIcon index={index} /></span>
      <span className="event-alternative__content">
        <span className="event-alternative__title" id={`${id}-title`}>{alternative.title}</span>
        <span className="event-alternative__description" id={`${id}-description`}>{alternative.description}</span>
      </span>
      <span className="event-alternative__indicator" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 10 3.5 3.5 6.5-7" /></svg>
      </span>
    </Card>
  );
}
