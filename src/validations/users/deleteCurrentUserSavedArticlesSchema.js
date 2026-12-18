import { Joi, Segments } from 'celebrate';

export const deleteCurrentUserSavedArticlesSchema = {
  [Segments.QUERY]: Joi.object({}),
};
