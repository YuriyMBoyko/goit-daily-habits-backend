import { Joi, Segments } from 'celebrate';
import { paginationSchema, ObjectIdValidator } from '../validationHelper.js';

export const getRecommendedArticlesSchema = {
  [Segments.QUERY]: paginationSchema.keys({
    category: Joi.string().custom(ObjectIdValidator),
  }),
};