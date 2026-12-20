import { Joi, Segments } from 'celebrate';

export const requestEmailChangeSchema = {
    [Segments.BODY]: Joi.object({
        email: Joi.string().trim().lowercase().email().max(64).required(),
    }).required(),
};