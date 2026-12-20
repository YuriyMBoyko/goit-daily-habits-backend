import { createSession } from './auth/createSession.js';
import { setSessionCookies } from './auth/setSessionCookies.js';
import { loginUser } from './auth/loginUser.js';

export const auth = {
  createSession,
  setSessionCookies,
  loginUser,
};