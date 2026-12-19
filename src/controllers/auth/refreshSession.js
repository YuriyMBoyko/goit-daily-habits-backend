import createHttpError from 'http-errors';
import { Session } from '../../models/session.js';
import { auth as service } from '../../services/index.js';

export const refreshSession = async (req, res) => {
  const { sessionId, refreshToken } = req.cookies ?? {};

  if (!sessionId || !refreshToken || !isValidObjectId(sessionId)) {
    throw createHttpError(401, 'Invalid session credentials');
  }

  const session = await Session.findOne({
    _id: sessionId,
    refreshToken,
  });

  if (!session) {
    throw createHttpError(401, 'Bad session');
  }

  const isTokenExpired = new Date() > session.refreshTokenValidUntil;

  if (isTokenExpired) {
    await session.deleteOne();
    res.clearCookie('sessionId');
    res.clearCookie('accessToken');
    res.clearCookie('refreshToken');
    throw createHttpError(401, 'Session token expired');
  }

  await session.deleteOne();
  const newSession = await service.createSession(session.userId);
  service.setSessionCookies(res, newSession);

  res.status(200).json({ messages: 'Session refreshed successfully' });
}