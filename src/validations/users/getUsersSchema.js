import { Joi, Segments } from 'celebrate';
import { paginationSchema } from '../validationHelper.js';

export const getUsersSchema = {
  [Segments.QUERY]: paginationSchema.keys({
    search: Joi.string().trim().allow(''),
  }),
};