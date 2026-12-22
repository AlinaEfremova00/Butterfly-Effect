import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Layout from '../components/layout/Layout.jsx';
import PagePlaceholder from '../components/common/PagePlaceholder.jsx';
import LandingPage from '../features/events/LandingPage.jsx';
import EventCatalog from '../features/events/EventCatalog.jsx';
import EventDetails from '../features/events/EventDetails.jsx';
import { ROUTES } from './routes.js';

// Replace each placeholder here when its feature is ready; route paths stay stable.
export function AppRoutes() {
  const homeAction = { to: ROUTES.HOME, label: 'На главную' };
  const eventsAction = { to: ROUTES.EVENTS, label: 'К событиям' };

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path={ROUTES.HOME} element={<LandingPage />} />
        <Route path={ROUTES.EVENTS} element={<EventCatalog />} />
        <Route path={ROUTES.EVENT} element={<EventDetails />} />
        <Route path={ROUTES.SIMULATION} element={<PagePlaceholder title="Альтернативная реальность" description="Симуляция в разработке." action={eventsAction} />} />
        <Route path="*" element={<PagePlaceholder title="Страница не найдена" description="Вернитесь в известную временную линию." action={homeAction} />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <AppRoutes />
      </MotionConfig>
    </BrowserRouter>
  );
}
