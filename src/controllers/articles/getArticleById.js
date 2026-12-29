import createHttpError from "http-errors";
import { Article } from "../../models/article.js";

export const getArticleById = async (req, res) => {
  res.json('getArticleById Ok');
};