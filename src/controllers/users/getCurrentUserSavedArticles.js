import { Article } from '../../models/article.js';

export const getCurrentUserSavedArticles = async (req, res) => {
  const { savedArticles } = req.user;

  const page = Number(req.query.page) || 1;
  const perPage = Number(req.query.perPage) || 10;
  const skip = (page - 1) * perPage;

  const totalArticles = savedArticles.length;
  const totalPages = Math.ceil(totalArticles / perPage);

  const pageIds = savedArticles.slice(skip, skip + perPage);

  const foundArticles = await Article.find({ _id: { $in: pageIds } }).lean();

  // зберігаємо порядок, у якому статті були додані до збережених
  const articlesById = new Map(
    foundArticles.map((article) => [String(article._id), article]),
  );

  const articles = pageIds
    .map((id) => articlesById.get(String(id)))
    .filter(Boolean);

  res.status(200).json({
    page,
    perPage,
    totalArticles,
    totalPages,
    articles,
  });
};
