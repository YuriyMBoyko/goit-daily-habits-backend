import crypto from "node:crypto";
import { Session } from "../../models/session.js";
import  { ACCESS_TOKEN_VALID_TIME, REFRESH_TOKEN_VALID_TIME } from '../../constants/time.js';

export const createSession = async (userId) => {
  return Session.create({
    userId,
    accessToken: crypto.randomUUID(),
    refreshToken: crypto.randomUUID(),
    accessTokenValidUntil: new Date(Date.now() + ACCESS_TOKEN_VALID_TIME),
    refreshTokenValidUntil: new Date(Date.now() + REFRESH_TOKEN_VALID_TIME),
  });
};