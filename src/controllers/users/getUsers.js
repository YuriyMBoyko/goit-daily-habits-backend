import createHttpError from "http-errors";
import { User } from "../../models/user.js";

export const getUsers = async (req, res) => {
  res.json('getUsers Ok');
};