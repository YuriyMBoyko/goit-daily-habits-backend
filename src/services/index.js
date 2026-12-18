import { createSession } from './auth/createSession.js';
import { setSessionCookies } from './auth/setSessionCookies.js';

export const auth = {
  createSession,
  setSessionCookies,
};