import createHttpError from "http-errors";
import bcrypt from 'bcrypt';
import { User } from "../../models/user.js";
import { auth as service } from '../../services/index.js';

export const registerUser = async (req, res) => {
  const { name, email, password } = req.body;
  const emailUsed = await User.findOne({ email });

  if (emailUsed) {
    throw createHttpError(409, "Email in use");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = await User.create({
    name,
    email,
    password: hashedPassword,
  });

  const newSession = await service.createSession(newUser._id);
  service.setSessionCookies(res, newSession);

  res.status(201).json(newUser);
};
