import { Link, NavLink } from 'react-router-dom';
import { ROUTES } from '../../app/routes.js';

export function ButterflyLogo({ className = '' }) {
  return (
    <svg className={className} width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true" focusable="false">
      <path d="M18 18C14 9 6.8 4 3.5 7.4C-.1 11.1 4.7 20.2 14.4 21.3C7.2 20.6 5.2 25.7 8.2 29C11.3 32.4 16.2 26.9 18 19.5M18 18C22 9 29.2 4 32.5 7.4C36.1 11.1 31.3 20.2 21.6 21.3C28.8 20.6 30.8 25.7 27.8 29C24.7 32.4 19.8 26.9 18 19.5" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18 12.5C16.9 10.1 15.7 9 14.2 8.4M18 12.5C19.1 10.1 20.3 9 21.8 8.4M18 13.5V26" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
      <path d="M5.5 10.2C9 10.9 13 14.1 18 18M30.5 10.2C27 10.9 23 14.1 18 18M10.2 26C13.2 24.9 15.6 21.6 18 18M25.8 26C22.8 24.9 20.4 21.6 18 18" stroke="currentColor" strokeOpacity=".45" strokeWidth=".9" strokeLinecap="round" />
    </svg>
  );
}

const navItems = [
  { to: ROUTES.HOME, label: 'Главная', end: true },
  { to: ROUTES.EVENTS, label: 'События' },
];

export function Header() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link className="brand" to={ROUTES.HOME} aria-label="Butterfly Effect — главная">
          <ButterflyLogo className="brand__symbol" />
          <span>Butterfly Effect</span>
        </Link>
        <nav className="site-nav" aria-label="Основная навигация">
          {navItems.map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => `site-nav__link${isActive ? ' is-active' : ''}`}>
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Header;
