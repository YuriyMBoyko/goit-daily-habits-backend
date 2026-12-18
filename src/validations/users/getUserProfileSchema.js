import { Joi, Segments } from 'celebrate';

export const getUserProfileSchema = {
  [Segments.QUERY]: Joi.object({}),
};