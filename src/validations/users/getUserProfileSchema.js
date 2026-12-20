import { Joi, Segments } from 'celebrate';
import { paginationSchema, ObjectIdValidator } from '../validationHelper.js';

export const getUserProfileSchema = {
  [Segments.PARAMS]: Joi.object({
    userId: Joi.string().custom(ObjectIdValidator).required(),
  }),
  [Segments.QUERY]: paginationSchema,
};
