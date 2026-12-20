import { Joi, Segments } from 'celebrate';
import { paginationSchema, ObjectIdValidator } from '../validationHelper.js';

export const getArticleIdRecommendedSchema = {
  [Segments.PARAMS]: Joi.object({
    articleId: Joi.string().custom(ObjectIdValidator).required(),
  }),
  [Segments.QUERY]: paginationSchema,
};