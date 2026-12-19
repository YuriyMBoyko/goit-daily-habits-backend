import { Router } from "express";
import { celebrate } from "celebrate";
import { auth as controller } from "../controllers/index.js";
import { auth as validation } from "../validations/index.js";
import { authenticate } from "../middlewares/authenticate.js";

const authRouter = Router();

authRouter.post(
  "/register",
  celebrate(validation.registerUserSchema),
  controller.registerUser,
);
authRouter.post(
  "/login",
  celebrate(validation.loginUserSchema),
  controller.loginUser,
);
authRouter.post("/logout", authenticate, controller.logoutUser);
authRouter.post("/refresh", controller.refreshSession);

export default authRouter;
