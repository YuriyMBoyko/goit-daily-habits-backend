import { registerUserSchema } from './auth/registerUserSchema.js';
import { loginUserSchema } from './auth/loginUserSchema.js';
import { getUsersSchema } from './users/getUsersSchema.js';
import { getUserProfileSchema } from './users/getUserProfileSchema.js';
import { getCurrentUserArticlesSchema } from './users/getCurrentUserArticlesSchema.js';
import { getCurrentUserSavedArticlesSchema } from './users/getCurrentUserSavedArticlesSchema.js';
import { updateCurrentUserSavedArticlesSchema } from './users/updateCurrentUserSavedArticlesSchema.js';
import { deleteCurrentUserSavedArticlesSchema } from './users/deleteCurrentUserSavedArticlesSchema.js';
import { getArticlesSchema } from './articles/getArticlesSchema.js';
import { getArticleIdSchema } from './articles/getArticleIdSchema.js';
import { getArticleIdRecommendedSchema } from './articles/getArticleIdRecommendedSchema.js';
import { createArticleSchema } from './articles/createArticleSchema.js';
import { getRecommendedArticlesSchema } from './articles/getRecommendedArticlesSchema.js';

export const auth = {
  registerUserSchema,
  loginUserSchema,
};

export const users = {
  getUsersSchema,
  getUserProfileSchema,
  getCurrentUserArticlesSchema,
  getCurrentUserSavedArticlesSchema,
  updateCurrentUserSavedArticlesSchema,
  deleteCurrentUserSavedArticlesSchema,
}

export const articles = {
  getArticlesSchema,
  getArticleIdSchema,
  getArticleIdRecommendedSchema,
  createArticleSchema,
  getRecommendedArticlesSchema,
}