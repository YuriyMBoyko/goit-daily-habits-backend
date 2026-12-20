import createHttpError from 'http-errors';
import { User } from '../../models/user.js';
import { Article } from '../../models/article.js';

export const getUserProfile = async (req, res) => {
  const { userId } = req.params;
  const page = req.query.page ?? 1;
  const perPage = req.query.perPage ?? 10;

  const user = await User.findById(userId).select('-password').lean();

  if (!user) {
    throw createHttpError(404, 'User not found');
  }

  const filter = { ownerId: userId };
  const totalArticles = await Article.countDocuments(filter);
  const articles = await Article.find(filter)
    .populate('category')
    .sort({ createdAt: -1 })
    .skip((page - 1) * perPage)
    .limit(perPage)
    .lean();

  const totalPages = Math.ceil(totalArticles / perPage);

  res.status(200).json({
    user,
    articles,
    pagination: {
      page,
      perPage,
      totalItems: totalArticles,
      totalPages,
      hasPrevPage: page > 1,
      hasNextPage: page < totalPages,
    },
  });
};
