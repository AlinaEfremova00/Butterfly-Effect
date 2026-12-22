import { useNavigate, Link } from 'react-router-dom';
import { flushSync } from 'react-dom';
import { ROUTES } from '../../app/routes.js';
import { ButterflyLogo } from '../../components/layout/Header.jsx';
import { Button } from '../../components/ui/index.js';
import './landing.css';

const asset = (name) => `${import.meta.env.BASE_URL}assets/${name}`;

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 12h15m-6-6 6 6-6 6" />
    </svg>
  );
}

function StepIcon({ kind }) {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {kind === 'event' && <><circle cx="14" cy="14" r="10"/><path d="M14 8v6l4 2.5M14 2v3M14 23v3M2 14h3M23 14h3"/></>}
      {kind === 'change' && <><path d="M6 4v13a5 5 0 0 0 5 5h11M6 10c0 3 2 4 5 4h6a5 5 0 0 0 5-5V4M18 8l4-4 4 4M18 18l4 4-4 4"/><circle cx="6" cy="4" r="2" fill="var(--color-bg)"/></>}
      {kind === 'world' && <><circle cx="14" cy="14" r="9.5"/><ellipse cx="14" cy="14" rx="4.5" ry="9.5"/><path d="M5 10h18M5 18h18M14 4.5v19"/><path d="M3 21C9 25 25 18 26 9" strokeDasharray="1.5 3"/></>}
    </svg>
  );
}

const steps = [
  { icon: 'event', title: 'Выбери событие', text: 'Найди момент, который изменил ход истории.' },
  { icon: 'change', title: 'Измени прошлое', text: 'Прими другое решение в ключевой точке времени.' },
  { icon: 'world', title: 'Исследуй новую реальность', text: 'Узнай, каким мог бы стать сегодняшний мир.' },
];

function HeroArtwork() {
  return (
    <div className="landing-hero__art" aria-hidden="true">
      <div className="landing-hero__halo" />
      <img className="landing-hero__planet" src={asset('planet.svg')} alt="" width="900" height="820" fetchpriority="high" draggable="false" />
      <img className="landing-hero__butterfly" src={asset('butterfly.svg')} alt="" width="500" height="390" fetchpriority="high" draggable="false" />
      <div className="landing-hero__dust">
        {Array.from({ length: 10 }, (_, index) => <i key={index} />)}
      </div>
    </div>
  );
}

export default function LandingPage() {
  const navigate = useNavigate();

  function openEvents(event) {
    // Keep the native link behavior for keyboard modifiers and unsupported browsers.
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.altKey || event.ctrlKey || event.shiftKey) return;
    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    event.preventDefault();
    document.startViewTransition(() => flushSync(() => navigate(ROUTES.EVENTS)));
  }

  return (
    <div className="landing-page" id="landing-top">
      <section className="landing-hero" aria-labelledby="landing-title">
        <div className="landing-hero__stars" aria-hidden="true" />
        <div className="container landing-hero__inner">
          <HeroArtwork />
          <div className="landing-hero__copy">
            <p className="landing-hero__eyebrow">Интерактивный симулятор реальности</p>
            <h1 className="landing-hero__title" id="landing-title" lang="en" aria-label="Butterfly Effect">
              <span>Butterfly</span>
              <span>Effect</span>
            </h1>
            <p className="landing-hero__description">Одно решение. Тысячи последствий. Измени прошлое и узнай, каким мог бы стать наш мир.</p>
            <div className="landing-hero__actions">
              <Button to={ROUTES.EVENTS} size="lg" className="landing-hero__cta" rightIcon={<ArrowIcon />} onClick={openEvents}>
                Изменить историю
              </Button>
            </div>
          </div>
          <a className="landing-hero__scroll" href="#how-it-works" aria-label="Как это работает">
            <span className="landing-hero__scroll-line" aria-hidden="true" />
            <span>Как это работает</span>
          </a>
        </div>
      </section>

      <section className="landing-how" id="how-it-works" aria-labelledby="how-title">
        <div className="container landing-how__inner">
          <h2 id="how-title">Как это работает</h2>
          <ol className="landing-how__steps">
            {steps.map((step, index) => (
              <li className="landing-how__step" key={step.icon}>
                <div className="landing-how__step-top">
                  <span className="landing-how__icon"><StepIcon kind={step.icon}/></span>
                  <span className="landing-how__number" aria-hidden="true">0{index + 1}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <footer className="landing-footer">
        <div className="container landing-footer__inner">
          <a className="brand landing-footer__brand" href="#landing-top" aria-label="Butterfly Effect — наверх">
            <ButterflyLogo className="brand__symbol" />
            <span>Butterfly Effect</span>
          </a>
          <span className="landing-footer__note">Интерактивный проект об альтернативной истории</span>
          <Link className="landing-footer__link" to={ROUTES.EVENTS}>События <ArrowIcon /></Link>
        </div>
      </footer>
    </div>
  );
}
