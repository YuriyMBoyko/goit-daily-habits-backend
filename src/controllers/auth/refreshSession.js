import createHttpError from "http-errors";
import { Session } from "../../models/session.js";
import { auth as service } from '../../services/index.js';

export const refreshSession = (req, res) => {
  res.json('Refresh Session Ok');
}