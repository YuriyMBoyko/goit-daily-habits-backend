import { Router } from 'express';
import { celebrate } from 'celebrate';
import { authenticate } from '../middlewares/authenticate.js';
import { articles as controller } from '../controllers/index.js';
import { articles as validation } from '../validations/index.js';

const articlesRouter = Router();

articlesRouter.get('/', celebrate(validation.getArticlesSchema), controller.getArticles);
articlesRouter.post('/', authenticate, celebrate(validation.createArticleSchema), controller.createArticle);
articlesRouter.get('/recommended', celebrate(validation.getRecommendedArticlesSchema), controller.getRecommendedArticles);
articlesRouter.get('/:articleId', celebrate(validation.getArticleIdSchema), controller.getArticleById);
articlesRouter.get('/:articleId/recommended', celebrate(validation.getArticleIdRecommendedSchema), controller.getRecommendedArticlesByArticleId);

export default articlesRouter;