import { registerUser } from './auth/registerUser.js';
import { loginUser } from './auth/loginUser.js';
import { logoutUser } from './auth/logoutUser.js';
import { refreshSession } from './auth/refreshSession.js';
import { getCategories } from './categories/getCategories.js';
import { getUsers } from './users/getUsers.js';
import { getUserProfile } from './users/getUserProfile.js';
import { getCurrentUser } from './users/getCurrentUser.js';
import { getCurrentUserArticles } from './users/getCurrentUserArticles.js';
import { getCurrentUserSavedArticles } from './users/getCurrentUserSavedArticles.js';
import { updateCurrentUserSavedArticle } from './users/updateCurrentUserSavedArticle.js';
import { deleteCurrentUserSavedArticle } from './users/deleteCurrentUserSavedArticle.js';
import { getArticles } from './articles/getArticles.js';
import { createArticle } from './articles/createArticle.js';
import { getArticleById } from './articles/getArticleById.js';
import { getRecommendedArticlesByArticleId } from './articles/getRecommendedArticlesByArticleId.js';
import { updateCurrentUser } from './users/updateCurrentUser.js';
import { requestEmailChange } from './users/requestEmailChange.js';
import { verifyEmail } from './users/verifyEmail.js';

export const auth = {
  registerUser,
  loginUser,
  logoutUser,
  refreshSession,
}

export const users = {
  getUsers,
  getUserProfile,
  getCurrentUser,
  getCurrentUserArticles,
  getCurrentUserSavedArticles,
  updateCurrentUserSavedArticle,
  deleteCurrentUserSavedArticle,
  updateCurrentUser,
  requestEmailChange,
  verifyEmail,
}

export const categories = {
  getCategories,
}

export const articles = {
  getArticles,
  createArticle,
  getArticleById,
  getRecommendedArticlesByArticleId,
}