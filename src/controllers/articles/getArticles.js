import createHttpError from "http-errors";
import { Article } from "../../models/article.js";

export const getArticles = async (req, res) => {
  res.json('getArticles Ok');
};