import { Joi, Segments } from 'celebrate';

export const createArticleSchema = {
  [Segments.QUERY]: Joi.object({}),
};