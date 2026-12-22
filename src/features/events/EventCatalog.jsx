import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import { Button } from '../../components/ui/index.js';
import { EVENT_CATEGORIES, events, filterEventsByCategory } from '../../data/events.js';
import EventCard from './EventCard.jsx';
import './catalog.css';

export function EventCatalog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedCategory = searchParams.get('category');
  const category = EVENT_CATEGORIES.includes(requestedCategory) ? requestedCategory : 'Все';
  const visibleEvents = filterEventsByCategory(category);
  const reducedMotion = useReducedMotion();

  function selectCategory(next) {
    if (next === category) return;
    setSearchParams((previous) => {
      const params = new URLSearchParams(previous);
      if (next === 'Все') params.delete('category');
      else params.set('category', next);
      return params;
    }, { replace: true, preventScrollReset: true });
  }

  return (
    <section className="event-catalog" aria-labelledby="event-catalog-title">
      <div className="container event-catalog__inner">
        <header className="event-catalog__header">
          <h1 id="event-catalog-title">Выбери точку в истории</h1>
          <p>Каждое событие — начало другой реальности</p>
        </header>
        <div className="event-catalog__controls">
          <div className="event-catalog__filters" role="group" aria-label="Категории исторических событий">
            {EVENT_CATEGORIES.map((item) => (
              <Button key={item} variant={item === category ? 'primary' : 'outline'} size="sm" className="event-catalog__filter" aria-pressed={item === category} onClick={() => selectCategory(item)}>
                {item}
              </Button>
            ))}
          </div>
          <p className="event-catalog__count" role="status" aria-live="polite" aria-atomic="true"><span className="event-catalog__count-dot" aria-hidden="true"/> <span>События: <strong>{visibleEvents.length}</strong> из {events.length}</span></p>
        </div>
        <motion.ul className="event-catalog__grid" layout={reducedMotion ? false : 'size'}>
          <AnimatePresence initial={false} mode="popLayout">
            {visibleEvents.map((event) => (
              <motion.li key={event.id} className="event-catalog__item" layout={reducedMotion ? false : 'position'} initial={reducedMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }} transition={reducedMotion ? { duration: 0 } : { duration: 0.26, layout: { duration: 0.38, ease: [0.22, 1, 0.36, 1] } }}>
                <EventCard event={event}/>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
        {visibleEvents.length === 0 && <p className="event-catalog__empty">В этой категории пока нет событий.</p>}
      </div>
    </section>
  );
}

export default EventCatalog;
