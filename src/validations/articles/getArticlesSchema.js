import { Joi, Segments } from 'celebrate';
import { paginationSchema, ObjectIdValidator } from '../validationHelper.js';

export const getArticlesSchema = {
  [Segments.QUERY]: paginationSchema.keys({
    category: Joi.string().trim().allow(''), //.custom(ObjectIdValidator),
    type: Joi.string().valid('popular'),
  }),
};