import { Session } from "../../models/session.js";

export const logoutUser = async (req, res) => {
  const { sessionId } = req.cookies;

  if (sessionId && req.user?._id) {
    await Session.deleteOne({ _id: sessionId, userId: req.user._id });
  } else if (sessionId) {
    await Session.deleteOne({ _id: sessionId });
  }

  res.clearCookie("sessionId");
  res.clearCookie("accessToken");
  res.clearCookie("refreshToken");

  res.status(204).send();
};
