import createHttpError from "http-errors";
import { User } from "../../models/user.js";
import { Article } from "../../models/article.js";

export const updateCurrentUserSavedArticle = async (req, res, next) => {
  try {
    const { articleId } = req.params;
    const user = req.user;

    const article = await Article.findById(articleId);

    if (!article) {
      return next(createHttpError(404, 'Article not found'));
    };

    const userArticlesUpdate = await User.findOneAndUpdate(
      { _id: user._id, },
      { $addToSet: { savedArticles: articleId } },
      { returnDocument: 'after' }
    );

    res.status(200).json(userArticlesUpdate);
  } catch(error) {
    next(error);
  }
};