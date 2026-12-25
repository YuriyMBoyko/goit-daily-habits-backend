import { Article } from '../../models/article.js';

export const getRecommendedArticles = async (req, res) => {
  const page = Number(req.query.page) || 1;
  const perPage = Number(req.query.perPage) || 10;
  const { category } = req.query;

  const filter = category ? { category } : {};
  const skip = (page - 1) * perPage;

  const [articles, totalArticles] = await Promise.all([
    Article.find(filter)
      .sort({ rate: -1, date: -1, _id: -1 })
      .skip(skip)
      .limit(perPage),
    Article.countDocuments(filter),
  ]);

  res.status(200).json({
    page,
    perPage,
    totalArticles,
    totalPages: Math.ceil(totalArticles / perPage),
    articles,
  });
};