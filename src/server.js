import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
/*
import swaggerUi from 'swagger-ui-express';
*/
import { errors } from 'celebrate';
import cookieParser from 'cookie-parser';
import 'dotenv/config';
import { connectMongoDB } from './db/connectMongoDB.js';
import { notFoundHandler } from './middlewares/notFoundHandler.js';
import { errorHandler } from './middlewares/errorHandler.js';
import { logger } from './middlewares/logger.js';
import authRouter from './routes/authRoutes.js';
import usersRouter from './routes/usersRoutes.js';
import categoriesRouter from './routes/categoriesRoutes.js';
import articlesRouter from './routes/articlesRoutes.js';

const PORT = process.env.PORT ?? 3000;
/*
const spec = JSON.parse(
  await readFile(new URL('../docs/openapi.json', import.meta.url), 'utf8'),
);
*/
const app = express();

app.use(cors());
app.use(helmet());
app.use(logger);
app.use(express.json());

app.use(cookieParser());
/*
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(spec));
*/
app.use('/api/auth', authRouter);
app.use('/api/users', usersRouter);
app.use('/api/categories', categoriesRouter);
app.use('/api/articles', articlesRouter);

app.use(notFoundHandler);
app.use(errors());
app.use(errorHandler);

try {
  await connectMongoDB();

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
} catch (error) {
  console.error(`Server startup failed: ${error.message}`);
  process.exit();
}