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
    const categoryParam = typeof category === 'string' ? category.trim() : '';

    if (categoryParam) {
      if (mongoose.isValidObjectId(categoryParam)) {
        filter.category = new mongoose.Types.ObjectId(categoryParam);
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
            articles: [],
          });
        }

        filter.category = categoryDoc._id;
      }
    }

    const isPopular = type === 'popular';
    const skip = (page - 1) * perPage;

    const savesCountStages = [
      {
        $lookup: {
          from: User.collection.name,
          let: {
            articleIdObj: '$_id',
            articleIdStr: { $toString: '$_id' },
          },
          pipeline: [
            {
              $match: {
                $expr: {
                  $or: [
                    { $in: ['$$articleIdObj', { $ifNull: ['$savedArticles', []] }] },
                    { $in: ['$$articleIdStr', { $ifNull: ['$savedArticles', []] }] },
                  ],
                },
              },
            },
            { $count: 'count' },
          ],
          as: 'savedByUsers',
        },
      },
      {
        $addFields: {
          savesCount: {
            $ifNull: [{ $arrayElemAt: ['$savedByUsers.count', 0] }, 0],
          },
        },
      },
    ];

    const pipeline = [
      { $match: filter },
      ...(isPopular
        ? [
            ...savesCountStages,
            { $sort: { savesCount: -1, date: -1, _id: -1 } },
            { $skip: skip },
            { $limit: perPage },
          ]
        : [
            { $sort: { date: -1, _id: -1 } },
            { $skip: skip },
            { $limit: perPage },
            ...savesCountStages,
          ]),
      {
        $lookup: {
          from: 'categories',
          localField: 'category',
          foreignField: '_id',
          as: 'category',
          pipeline: [{ $project: { name: 1, slug: 1 } }],
        },
      },
      { $unwind: { path: '$category', preserveNullAndEmptyArrays: true } },
      {
        $lookup: {
          from: 'users',
          localField: 'ownerId',
          foreignField: '_id',
          as: 'ownerId',
          pipeline: [{ $project: { name: 1 } }],
        },
      },
      { $unwind: { path: '$ownerId', preserveNullAndEmptyArrays: true } },
      {
        $project: {
          article: 0,
          savedByUsers: 0,
        },
      },
    ];

    const [totalItems, items, userSavedArticles] = await Promise.all([
      Article.countDocuments(filter),
      Article.aggregate(pipeline),
      req.user?._id
        ? User.findById(req.user._id).select('savedArticles').lean()
        : Promise.resolve(null),
    ]);

    const savedSet = new Set(
      (userSavedArticles?.savedArticles ?? []).map((id) => id.toString())
    );
    const currentUserId = req.user?._id?.toString();

    const articlesWithSavedStatus = items.map((item) => {
      const ownerId = (item.ownerId?._id ?? item.ownerId)?.toString();

      return {
        ...item,
        isSaved: savedSet.has(item._id.toString()),
        isAuthor: Boolean(currentUserId && ownerId && currentUserId === ownerId),
      };
    });

    const totalPages = Math.ceil(totalItems / perPage);

    res.status(200).json({
      page,
      perPage,
      totalArticles: totalItems,
      totalPages,
      articles: articlesWithSavedStatus,
    });
  } catch (error) {
    next(error);
  }
};
