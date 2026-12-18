import  { ACCESS_TOKEN_VALID_TIME, REFRESH_TOKEN_VALID_TIME } from '../../constants/time.js';

export const setSessionCookies = (res, session) => {
  const baseOptions = {
    httpOnly: true,
    secure: true,
    sameSite: "none",
  };

  res.cookie("accessToken", session.accessToken, {
    ...baseOptions,
    maxAge: ACCESS_TOKEN_VALID_TIME,
  });

  res.cookie("refreshToken", session.refreshToken, {
    ...baseOptions,
    maxAge: REFRESH_TOKEN_VALID_TIME,
  });

  res.cookie("sessionId", session._id, {
    ...baseOptions,
    maxAge: REFRESH_TOKEN_VALID_TIME,
  });
};