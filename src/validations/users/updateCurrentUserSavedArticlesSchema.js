import { Joi, Segments } from 'celebrate';
import { ObjectIdValidator } from '../validationHelper.js';

export const updateCurrentUserSavedArticlesSchema = {
  [Segments.PARAMS]: Joi.object({
    articleId: Joi.string().custom(ObjectIdValidator).required(),
  }),
};
