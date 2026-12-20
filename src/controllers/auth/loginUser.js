import { auth as service } from '../../services/index.js';

export const loginUser = async (req, res) => {
  const { user, session } = await service.loginUser(req.body);

  service.setSessionCookies(res, session);

  res.status(200).json(user);
};
