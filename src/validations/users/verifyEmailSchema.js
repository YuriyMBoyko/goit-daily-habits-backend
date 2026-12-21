import { Joi, Segments } from 'celebrate';

export const verifyEmailSchema = {
    [Segments.BODY]: Joi.object({
        token: Joi.string().required(),
    }).required(),
};