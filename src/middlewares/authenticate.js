import createHttpError from 'http-errors';
import { isValidObjectId } from 'mongoose';
import { Session } from '../models/session.js';
import { User } from '../models/user.js';

const BAD_SESSION = 'Bad session';

export const authenticate = (reqOrOptional, res, next) => {
  if (typeof reqOrOptional === 'boolean') {
    return createAuthMiddleware(reqOrOptional);
  }

  return createAuthMiddleware(false)(reqOrOptional, res, next);
};

const createAuthMiddleware = (optional = false) => {
  return async (req, res, next) => {

    const handleUnauthorized = () => {
      if (optional) {
        req.user = null;
        return next();
      }

      return next(createHttpError(401, BAD_SESSION));
    }

    try {
      const { sessionId, accessToken } = req.cookies;

      if (!sessionId || !accessToken) {
        return handleUnauthorized();
      }

      console.log('Step 1 passed');

      if (
        typeof accessToken !== 'string' ||
        typeof sessionId !== 'string' ||
        !isValidObjectId(sessionId)
      ) {
        return handleUnauthorized();
      }

      console.log('Step 2 passed');

      const session = await Session.findOne({ _id: sessionId, accessToken });

      if (!session) {
        return handleUnauthorized();
      }

      console.log('Step 3 passed');

      const isTokenExpired = new Date() > session.accessTokenValidUntil;
      if (isTokenExpired) {
        return handleUnauthorized();
      }

      console.log('Step 4 passed');

      const user = await User.findOne({ _id: session.userId });
      if (!user) {
        return handleUnauthorized();
      }

      console.log('Step 5 passed');

      req.user = user;
      next();
    } catch(error) {
      next(error);
    }
  };
};
