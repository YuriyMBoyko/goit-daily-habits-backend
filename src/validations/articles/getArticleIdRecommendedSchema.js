import { Joi, Segments } from 'celebrate';

export const getArticleIdRecommendedSchema = {
  [Segments.QUERY]: Joi.object({}),
};