import { Router } from 'express';
import { celebrate } from 'celebrate';
import { auth as controller } from '../controllers/index.js';
import { auth as validation } from '../validations/index.js'

const authRouter = Router();

authRouter.post('/register', celebrate(validation.registerUserSchema), controller.registerUser);
authRouter.post('/login', celebrate(validation.loginUserSchema), controller.loginUser);
authRouter.post('/logout', controller.logoutUser);
authRouter.post('/refresh', controller.refreshSession);

export default authRouter;