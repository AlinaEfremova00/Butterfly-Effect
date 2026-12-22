import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ROUTES, eventPath } from '../../app/routes.js';
import { Badge, Card } from '../../components/ui/index.js';

export function EventCard({ event }) {
  const [imageFailed, setImageFailed] = useState(false);
  const { pathname, search } = useLocation();
  const linkState = pathname === ROUTES.EVENTS ? { fromCatalog: true, catalogCategory: new URLSearchParams(search).get('category') } : undefined;
  const imageSrc = `${import.meta.env.BASE_URL}${event.image.replace(/^\//, '')}`;
  const titleId = `event-title-${event.id}`;
  const yearId = `event-year-${event.id}`;
  const descriptionId = `event-description-${event.id}`;

  return (
    <Card as={Link} to={eventPath(event.id)} state={linkState} padding="none" className={`event-card event-card--${event.id}`} aria-labelledby={`${yearId} ${titleId}`} aria-describedby={descriptionId}>
      <div className="event-card__visual" aria-hidden="true">
        {!imageFailed && <img className="event-card__image" src={imageSrc} alt="" onError={() => setImageFailed(true)} width="720" height="480" decoding="async" />}
        <div className="event-card__scrim" />
      </div>
      <div className="event-card__top">
        <span className="event-card__year" id={yearId}>{event.year}</span>
        <Badge className="event-card__category">{event.category}</Badge>
      </div>
      <div className="event-card__body">
        <h2 className="event-card__title" id={titleId}>{event.title}</h2>
        <div className="event-card__bottom">
          <p className="event-card__description" id={descriptionId}>{event.description}</p>
          <span className="event-card__arrow" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>
          </span>
        </div>
      </div>
    </Card>
  );
}

export default EventCard;
