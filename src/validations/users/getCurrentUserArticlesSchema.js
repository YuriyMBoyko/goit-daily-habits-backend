import { Joi, Segments } from 'celebrate';
import { paginationSchema } from '../validationHelper.js';

export const getCurrentUserArticlesSchema = {
  [Segments.QUERY]: paginationSchema,
};
