import { auth as authService } from "../../services/index.js";

export const loginUser = async (req, res) => {
  const { user, session } = await authService.loginUser(req.body);

  authService.setSessionCookies(res, session);

  res.status(200).json({
    status: 200,
    message: "Successfully logged in an user!",
    data: {
      accessToken: session.accessToken,
      user,
    },
  });
};
