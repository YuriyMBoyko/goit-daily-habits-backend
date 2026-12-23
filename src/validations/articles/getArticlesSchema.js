import { Joi, Segments } from 'celebrate';
import { paginationSchema, ObjectIdValidator } from '../validationHelper.js';

export const getArticlesSchema = {
  [Segments.QUERY]: paginationSchema.keys({
    category: Joi.string().custom(ObjectIdValidator),
    type: Joi.string().valid('popular'),
  }),
};