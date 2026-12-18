import { Joi, Segments } from 'celebrate';

export const updateCurrentUserSavedArticlesSchema = {
  [Segments.QUERY]: Joi.object({}),
};
