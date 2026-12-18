import createHttpError from "http-errors";
import bcrypt from 'bcrypt';
import { User } from '../../models/user.js';
import { auth as service } from '../../services/index.js';

export const loginUser = (req, res) => {
  res.json('Login Ok');
};