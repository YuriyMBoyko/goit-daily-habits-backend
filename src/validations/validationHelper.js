import { Joi } from 'celebrate';
import { isValidObjectId } from 'mongoose';

export const paginationSchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  perPage: Joi.number().integer().min(5).max(20).default(10),
});

export const ObjectIdValidator = (value, helpers) => {
  return !isValidObjectId(value) ? helpers.message("Invalid id format"): value;
};