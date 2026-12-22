import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { ROUTES, simulationPath } from '../../app/routes.js';
import { events, EVENT_CATEGORIES } from '../../data/events.js';
import { Badge, Button } from '../../components/ui/index.js';
import PagePlaceholder from '../../components/common/PagePlaceholder.jsx';
import AlternativeCard from './AlternativeCard.jsx';
import RealityTransition from './RealityTransition.jsx';
import './details.css';

export const REALITY_TRANSITION_MS = 1000;

function ArrowIcon({ back = false }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={back ? 'M20 12H5m6-6-6 6 6 6' : 'M4 12h15m-6-6 6 6-6 6'} /></svg>;
}

function EventArtwork({ event }) {
  const [failed, setFailed] = useState(false);
  const src = `${import.meta.env.BASE_URL}${event.image.replace(/^\//, '')}`;
  return (
    <div className="event-details__art" aria-hidden="true">
      {!failed && <img className="event-details__image" src={src} alt="" width="720" height="480" decoding="async" onError={() => setFailed(true)} />}
      <div className="event-details__art-fade" />
    </div>
  );
}

function EventDetailsContent({ event }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedId, setSelectedId] = useState(null);
  const [transitionId, setTransitionId] = useState(null);
  const timer = useRef(null);
  const transitionLocked = useRef(false);
  const selected = event.alternatives.find((alternative) => alternative.id === selectedId);
  const transitioning = transitionId !== null;

  // Keep the catalogue's filter when the user followed a card from it.
  const fromCatalog = location.state?.fromCatalog === true;
  const category = location.state?.catalogCategory;
  const returnTo = EVENT_CATEGORIES.includes(category) && category !== 'Все'
    ? { pathname: ROUTES.EVENTS, search: `?${new URLSearchParams({ category })}` }
    : ROUTES.EVENTS;

  useEffect(() => {
    // Strict Mode-safe and cancels pending navigation on browser Back/unmount.
    return () => { if (timer.current !== null) window.clearTimeout(timer.current); };
  }, []);

  function returnToCatalog(click) {
    if (!fromCatalog || click.defaultPrevented || click.button !== 0 || click.metaKey || click.ctrlKey || click.shiftKey || click.altKey) return;
    click.preventDefault();
    navigate(-1);
  }

  function rewriteHistory(submit) {
    submit.preventDefault();
    if (!selected || transitionLocked.current) return;
    transitionLocked.current = true;
    const alternativeId = selected.id;
    setTransitionId(alternativeId);
    timer.current = window.setTimeout(() => {
      timer.current = null;
      // A regular push leaves this event available via the browser Back button.
      navigate(simulationPath(event.id, alternativeId));
    }, REALITY_TRANSITION_MS);
  }

  return (
    <section className="event-details" aria-labelledby="event-details-title">
      <div className="container event-details__inner" aria-busy={transitioning || undefined} inert={transitioning ? '' : undefined}>
        <Button to={returnTo} variant="ghost" size="sm" className="event-details__back" leftIcon={<ArrowIcon back />} onClick={returnToCatalog}>
          Назад к событиям
        </Button>
        <div className="event-details__hero">
          <div className="event-details__copy">
            <p className="event-details__year">{event.year}</p>
            <h1 className="event-details__title" id="event-details-title">{event.title}</h1>
            <Badge variant="primary" className="event-details__category">{event.category}</Badge>
            <p className="event-details__context">{event.fullDescription}</p>
          </div>
          <EventArtwork event={event} />
        </div>
        <div className="event-details__divider" aria-hidden="true"><span /><i /><span /></div>
        <form className="event-details__choices" onSubmit={rewriteHistory}>
          <header className="event-details__choices-header">
            <h2 id="event-choices-title">Что, если…</h2>
            <p>Выбери одно альтернативное решение.</p>
          </header>
          <fieldset className="event-details__alternatives" aria-labelledby="event-choices-title" disabled={transitioning}>
            <legend className="sr-only">Альтернативные решения</legend>
            {event.alternatives.map((alternative, index) => (
              <AlternativeCard key={alternative.id} alternative={alternative} index={index} name={`alternative-${event.id}`} checked={selectedId === alternative.id} onChange={setSelectedId} />
            ))}
          </fieldset>
          <div className="event-details__action">
            <Button type="submit" size="lg" className="event-details__cta" disabled={!selected || transitioning} rightIcon={<ArrowIcon />}>
              Переписать историю
            </Button>
          </div>
        </form>
      </div>
      {transitioning && <RealityTransition />}
    </section>
  );
}

export default function EventDetails() {
  const { eventId } = useParams();
  const location = useLocation();
  const event = events.find((item) => item.id === eventId);

  if (!event) return <PagePlaceholder title="Событие не найдено" description="Этой точки пока нет в нашей временной линии." action={{ to: ROUTES.EVENTS, label: 'Назад к событиям' }} />;

  // A new history entry or event starts with no selected alternative and no pending timer.
  return <EventDetailsContent key={`${event.id}:${location.key}`} event={event} />;
}
