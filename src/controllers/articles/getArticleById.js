import createHttpError from 'http-errors';
import { Article } from '../../models/article.js';
import { User } from '../../models/user.js';

export const getArticleById = async (req, res) => {
  const { articleId } = req.params;
  const article = await Article.findById(articleId)
    .select('title article img category rate ownerId date')
    .lean();

  if (!article) {
    throw createHttpError(404, 'Article not found');
  }

  const author = await User.findById(article.ownerId).select('name').lean();

  res.status(200).json({ ...article, author });
};
