import { Joi, Segments } from 'celebrate';
import { ObjectIdValidator } from '../validationHelper.js';

export const createArticleSchema = {
  [Segments.BODY]: Joi.object({
    title: Joi.string().trim().min(2).max(40).required(),
    article: Joi.string().trim().min(12).max(3000).required(),
    category: Joi.string().custom(ObjectIdValidator).required(),
  }),
};