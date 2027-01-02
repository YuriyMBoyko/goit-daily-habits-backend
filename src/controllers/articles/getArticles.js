import mongoose from 'mongoose';
import { Category } from '../../models/category.js';
import { Article } from '../../models/article.js';
import { User } from '../../models/user.js';

export const getArticles = async (req, res, next) => {
  try {
    const page = Number(req.query.page) || 1;
    const perPage = Number(req.query.perPage) || 10;
    const { category, type } = req.query;

    const filter = {};
    const categoryParam = (typeof category === 'string') ? category.trim() : '';
    
    if (categoryParam) {
      if (mongoose.isValidObjectId(categoryParam)) {
        filter.category = category;
      } else {
        const categoryDoc = await Category.findOne({ slug: categoryParam })
          .select('_id')
          .lean();

        if (!categoryDoc) {
          return res.status(200).json({
            page,
            perPage,
            totalArticles: 0,
            totalPages: 0,
            articles: []
          });
        }

        filter.category = categoryDoc._id;
      }
    }

    const sort =
      type === 'popular'
        ? { rate: -1, date: -1, _id: -1 }
        : { date: -1, _id: -1 };

    const skip = (page - 1) * perPage;

    const articlesQuery = Article.find(filter).sort(sort);

    const [totalItems, items, userSavedArticles] = await Promise.all([
      articlesQuery.clone().countDocuments(),
      articlesQuery
        .select('-article')
        .skip(skip)
        .limit(perPage)
        .populate('category', 'name slug')
        .populate('ownerId', 'name')
        .lean(),
      req.user
        ? User.findById(req.user._id).select('savedArticles').lean()
        : Promise.resole(null),
    ]);


      const savedSet = new Set(
        req.user?.savedArticles?.map((id) => id.toString()) || []
      );

      const articlesWithSavedStatus = items.map((item) => ({
        ...item,
        isSaved: savedSet.has(item._id.toString()),
        isAuthor: (req.user?._id === item.ownerId?._id),
      }));

    const totalPages = Math.ceil(totalItems / perPage);

    res.status(200).json({
      page,
      perPage,
      totalArticles: totalItems,
      totalPages,
      articles: articlesWithSavedStatus,
    });
  } catch(error) {
    next(error);
  }
};