import { generatePath } from 'react-router-dom';

export const ROUTES = Object.freeze({
  HOME: '/',
  EVENTS: '/events',
  EVENT: '/events/:eventId',
  SIMULATION: '/simulation/:eventId/:alternativeId',
});

export const eventPath = (eventId) =>
  generatePath(ROUTES.EVENT, { eventId: encodeURIComponent(eventId) });

export const simulationPath = (eventId, alternativeId) =>
  generatePath(ROUTES.SIMULATION, {
    eventId: encodeURIComponent(eventId),
    alternativeId: encodeURIComponent(alternativeId),
  });
