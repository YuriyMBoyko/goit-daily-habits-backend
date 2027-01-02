import mongoose from 'mongoose';
import createHttpError from 'http-errors';
import { User } from '../../models/user.js';
import { Article } from '../../models/article.js';

export const deleteCurrentUserSavedArticle = async (req, res, next) => {
  try {
    const { articleId } = req.params;
    const user = req.user;
    
    const articleIdStr = String(articleId);
    const valuesToRemove = [articleIdStr];

    if (mongoose.Types.ObjectId.isValid(articleIdStr)) {
      valuesToRemove.push(new mongoose.Types.ObjectId(articleIdStr));
    }

    const userArticlesUpdate = await User.findByIdAndUpdate(
      { _id: user._id },
      {
        $pull: {
          savedArticles: { $in: valuesToRemove }
        }
      },
      {
        returnDocument: 'after',
        strict: false,
      }
    );

    res.status(200).json(userArticlesUpdate);
  } catch(error) {
    next(error);
  }
};