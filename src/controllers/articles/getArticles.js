import { Article } from '../../models/article.js';

export const getArticles = async (req, res) => {
  const page = Number(req.query.page) || 1;
  const perPage = Number(req.query.perPage) || 10;
  const { category, type } = req.query;

  const filter = {};
  if (category) {
    filter.category = category;
  }

  const sort =
    type === 'popular'
      ? { rate: -1, date: -1, _id: -1 }
      : { date: -1, _id: -1 };

  const skip = (page - 1) * perPage;

  const articlesQuery = Article.find(filter).sort(sort);

  const [totalItems, items] = await Promise.all([
    articlesQuery.clone().countDocuments(),
    articlesQuery
      .skip(skip)
      .limit(perPage)
      .populate('category', 'name')
      .populate('ownerId', 'name')
      .lean(),
  ]);

  const totalPages = Math.ceil(totalItems / perPage);

  res.status(200).json({
    page,
    perPage,
    totalArticles: totalItems,
    totalPages,
    articles: items,
  });
};