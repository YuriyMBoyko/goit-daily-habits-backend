import { Article } from '../../models/article.js';

export const getCurrentUserArticles = async (req, res) => {
  const page = Number(req.query.page) || 1;
  const perPage = Number(req.query.perPage) || 10;
  const skip = (page - 1) * perPage;

  const filter = { ownerId: req.user._id };

  const [articles, totalItems] = await Promise.all([
    Article.find(filter)
      .sort({ date: -1, _id: -1 })
      .skip(skip)
      .limit(perPage)
      .lean(),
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
