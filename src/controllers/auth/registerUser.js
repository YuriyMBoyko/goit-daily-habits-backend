import createHttpError from "http-errors";
import { User } from "../../models/user.js";
import bcrypt from "bcrypt";
import { createSession } from "../../services/auth/createSession.js";
import { setSessionCookies } from "../../services/auth/setSessionCookies.js";

export const registerUser = async (req, res) => {
  const { name, email, password } = req.body;
  const emailUsed = await User.findOne({ email });

  if (emailUsed) {
    throw createHttpError(400, "Email in use");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = await User.create({
    name,
    email,
    password: hashedPassword,
  });

  const newSession = await createSession(newUser._id);
  setSessionCookies(res, newSession);

  res.status(201).json(newUser);
};
