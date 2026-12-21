import { Joi, Segments } from 'celebrate';

export const updateCurrentUserSchema = {
    [Segments.BODY]: Joi.object({
        name: Joi.string().trim().min(2).max(32),
        removeAvatar: Joi.boolean(),
    }),
};