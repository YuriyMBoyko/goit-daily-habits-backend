import createHttpError from 'http-errors';
import { isValidObjectId } from 'mongoose';
import { Session } from '../models/session.js';
import { User } from '../models/user.js';

const BAD_SESSION = 'Bad session';

export const authenticate = async (req, res, next) => {
  const { sessionId, accessToken } = req.cookies;

  if (!sessionId || !accessToken) {
    throw createHttpError(401, BAD_SESSION);
  }

  if (
    typeof accessToken !== 'string' ||
    typeof sessionId !== 'string' ||
    !isValidObjectId(sessionId)
  ) {
    throw createHttpError(401, BAD_SESSION);
  }

  const session = await Session.findOne({ _id: sessionId, accessToken });

  if (!session) {
    throw createHttpError(401, BAD_SESSION);
  }

  const isTokenExpired = new Date() > session.accessTokenValidUntil;
  if (isTokenExpired) {
    throw createHttpError(401, BAD_SESSION);
  }

  const user = await User.findOne({ _id: session.userId });
  if (!user) {
    throw createHttpError(401, BAD_SESSION);
  }

  req.user = user;

  next();
};
