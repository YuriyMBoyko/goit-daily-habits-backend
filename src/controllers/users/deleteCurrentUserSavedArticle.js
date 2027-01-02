import createHttpError from 'http-errors';
import { User } from '../../models/user.js';
import { Article } from '../../models/article.js';

export const deleteCurrentUserSavedArticle = async (req, res, next) => {
  try {
    const { articleId } = req.params;
    const user = req.user;
    
    const articleToDelete = await Article.findById(articleId);

    if (!articleToDelete) {
      return next(createHttpError(404, 'Article not found'));
    }

    const userArticlesUpdate = await User.findByIdAndUpdate(
      { _id: user._id },
      { $pull: { savedArticles: articleId } },
      { returnDocument: 'after' }
    );

    res.status(200).json(userArticlesUpdate);
  } catch(error) {
    next(error);
  }
};