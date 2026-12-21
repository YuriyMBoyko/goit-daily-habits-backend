import { Router } from 'express';
import { celebrate } from 'celebrate';
import { authenticate } from '../middlewares/authenticate.js';
import { users as controller } from '../controllers/index.js';
import { users as validation } from '../validations/index.js';
import { uploadAvatar } from '../middlewares/uploadAvatar.js';

const usersRouter = Router();

usersRouter.get('/me', authenticate, controller.getCurrentUser);
usersRouter.patch(
    '/me',
    authenticate,
    uploadAvatar,
    celebrate(validation.updateCurrentUserSchema),
    controller.updateCurrentUser,
);
usersRouter.post(
    '/me/request-email-change',
    authenticate,
    celebrate(validation.requestEmailChangeSchema),
    controller.requestEmailChange,
);

usersRouter.post(
    '/me/verify-email',
    authenticate,
    celebrate(validation.verifyEmailSchema),
    controller.verifyEmail,
);
usersRouter.get('/me/articles', authenticate, celebrate(validation.getCurrentUserArticlesSchema), controller.getCurrentUserArticles);
usersRouter.get('/me/saved-articles', authenticate, celebrate(validation.getCurrentUserSavedArticlesSchema), controller.getCurrentUserSavedArticles);
usersRouter.post('/me/saved-articles/:articleId', authenticate, celebrate(validation.updateCurrentUserSavedArticlesSchema), controller.updateCurrentUserSavedArticle);
usersRouter.delete('/me/saved-articles/:articleId', authenticate, celebrate(validation.deleteCurrentUserSavedArticlesSchema), controller.deleteCurrentUserSavedArticle);

usersRouter.get('/', celebrate(validation.getUsersSchema), controller.getUsers);
usersRouter.get('/:userId', celebrate(validation.getUserProfileSchema), controller.getUserProfile);

export default usersRouter;