import { Joi, Segments } from 'celebrate';

export const loginUserSchema = {
  [Segments.BODY]: Joi.object({}),
};