import { Joi, Segments } from 'celebrate';
import { ObjectIdValidator } from '../validationHelper.js';

export const getArticleIdSchema = {
  [Segments.PARAMS]: Joi.object({
    articleId: Joi.string().custom(ObjectIdValidator).required(),
  }),
  [Segments.QUERY]: Joi.object({}),
};
