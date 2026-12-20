import createHttpError from 'http-errors';
import { Article } from '../../models/article.js';

export const getRecommendedArticlesByArticleId = async (req, res) => {
  const { articleId } = req.params;
  const page = Number(req.query.page) || 1;
  const perPage = Number(req.query.perPage) || 10;

  const article = await Article.findById(articleId);
  if (!article) {
    throw createHttpError(404, 'Article not found');
  }

  const filter = {
    category: article.category,
    _id: { $ne: article._id },
  };
  const skip = (page - 1) * perPage;

  const [articles, totalItems] = await Promise.all([
    Article.find(filter)
      .sort({ rate: -1, date: -1, _id: -1 })
      .skip(skip)
      .limit(perPage),
    Article.countDocuments(filter),
  ]);

  const totalPages = Math.ceil(totalItems / perPage);

  res.status(200).json({
    page,
    perPage,
    totalItems,
    totalPages,
    articles,
  });
};