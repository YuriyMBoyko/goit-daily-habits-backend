import { Joi, Segments } from 'celebrate';
import { paginationSchema } from '../validationHelper.js';

export const getCurrentUserSavedArticlesSchema = {
  [Segments.QUERY]: paginationSchema,
};
