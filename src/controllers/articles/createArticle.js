import createHttpError from 'http-errors';
import { Article } from '../../models/article.js';
import { Category } from '../../models/category.js';
import { saveFileToCloudinary } from '../../utils/index.js';

export const createArticle = async (req, res) => {
  const { title, article, category } = req.body;
  const ownerId = req.user._id;

  if (!req.file) {
    throw createHttpError(400, 'Image is required');
  }

  const existingCategory = await Category.findById(category);

  if (!existingCategory) {
    throw createHttpError(404, 'Category not found');
  }

  const result = await saveFileToCloudinary(req.file.buffer);

  const newArticle = await Article.create({
    title,
    article,
    category,
    img: result.secure_url,
    ownerId,
    date: new Date().toISOString().split('T')[0],
  });

  res.status(201).json(newArticle);
};