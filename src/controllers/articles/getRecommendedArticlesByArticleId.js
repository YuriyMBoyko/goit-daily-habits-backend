import createHttpError from "http-errors";
import { Article } from "../../models/article.js";

export const getRecommendedArticlesByArticleId = async (req, res) => {
  res.json('getRecommendedArticlesByArticleId Ok');
};