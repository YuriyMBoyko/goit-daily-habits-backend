import { Joi, Segments } from 'celebrate';

export const getArticleIdSchema = {
  [Segments.QUERY]: Joi.object({}),
};