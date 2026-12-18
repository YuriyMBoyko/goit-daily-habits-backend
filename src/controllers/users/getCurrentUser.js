import createHttpError from "http-errors";
import { User } from "../../models/user.js";

export const getCurrentUser = async (req, res) => {
  res.json('getCurrentUser Ok');
};