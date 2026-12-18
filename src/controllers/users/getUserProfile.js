import createHttpError from "http-errors";
import { User } from "../../models/user.js";

export const getUserProfile = async (req, res) => {
  res.json('getUserProfile Ok');
};