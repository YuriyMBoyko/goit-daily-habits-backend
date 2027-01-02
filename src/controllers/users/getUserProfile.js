import mongoose from 'mongoose';
import createHttpError from 'http-errors';
import { User } from '../../models/user.js';

export const getUserProfile = async (req, res, next) => {
  try {
    const { userId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      throw createHttpError(404, 'Author was not found');
    }

    // 1. Обробляємо параметри пагінації з query
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const perPage = Math.max(1, parseInt(req.query.perPage, 10) || 10);
    const skip = (page - 1) * perPage;

    const authorObjectId = new mongoose.Types.ObjectId(userId);

    const result = await User.aggregate([
      // 2. Знаходимо автора
      {
        $match: { _id: authorObjectId },
      },
      // 3. Підтягуємо статті з підрахунком збережень та пагінацією
      {
        $lookup: {
          from: 'articles',
          let: { 
            authorId: '$_id',
            authorName: '$name',
          },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    { $eq: ['$ownerId', '$$authorId'] },
                  ],
                },
              },
            },
            // Рахуємо збереження для кожної статті
            {
              $lookup: {
                from: 'users',
                let: { articleId: '$_id' },
                pipeline: [
                  {
                    $match: {
                      $expr: {
                        $in: ['$$articleId', { $ifNull: ['$savedArticles', []] }],
                      },
                    },
                  },
                  { $count: 'count' },
                ],
                as: 'savesData',
              },
            },
            {
              $addFields: {
                savesCount: {
                  $ifNull: [{ $arrayElemAt: ['$savesData.count', 0] }, 0],
                },
              },
            },
            // Сортуємо ДО пагінації
            {
              $sort: {
                savesCount: -1,
                createdAt: -1,
              },
            },
            {
              $project: {
                savesData: 0,
              },
            },
            // 4. Розділяємо потік на загальну кількість і поточну сторінку
            {
              $facet: {
                metadata: [{ $count: 'totalItems' }],
                items: [
                  { $skip: skip },
                  { $limit: perPage },
                  {
                    $lookup: {
                      from: 'categories',
                      // УВАГА: якщо у схемі Article поле називається categoryId, замініть '$category' на '$categoryId'
                      localField: 'category',
                      foreignField: '_id',
                      pipeline: [
                        { $project: { _id: 1, name: 1, slug: 1 } },
                      ],
                      as: 'categoryData',
                    },
                  },
                  {
                    $addFields: {
                      // Замінюємо ID категорії на об'єкт (або name, якщо потрібна лише назва)
                      category: { $arrayElemAt: ['$categoryData', 0] },
                      // Заповнюємо ownerId даними поточного автора
                      ownerId: {
                        _id: '$$authorId',
                        name: '$$authorName',
                      },
                    },
                  },
                  // Прибираємо текст статті та тимчасові поля
                  {
                    $project: {
                      article: 0,
                      savesData: 0,
                      categoryData: 0,
                      __v: 0,
                    },
                  },
                ],
              },
            },
          ],
          as: 'articlesData',
        },
      },
      // 5. Розгортаємо результат $facet у зручну структуру
      {
        $addFields: {
          articlesFacet: { $arrayElemAt: ['$articlesData', 0] },
        },
      },
      {
        $addFields: {
          articles: { $ifNull: ['$articlesFacet.items', []] },
          totalArticles: {
            $ifNull: [{ $arrayElemAt: ['$articlesFacet.metadata.totalItems', 0] }, 0],
          },
          savedArticlesAmount: {
            $size: { $ifNull: ['$savedArticles', []] },
          },
        },
      },
      // 6. Приховуємо зайві та службові поля
      {
        $project: {
          password: 0,
          token: 0,
          __v: 0,
          articlesData: 0,
          articlesFacet: 0,
          savedArticles: 0,
        },
      },
    ]);

    if (!result.length) {
      throw createHttpError(404, 'Author was not found');
    }

    const author = result[0];
    const totalPages = Math.ceil(author.totalArticles / perPage);

    // 7. Повертаємо дані автора, статті та метадані пагінації
    res.status(200).json({
      ...author,
      page,
      perPage,
      totalPages,
    });
  } catch(error) {
    next(error);
  }



  // const user = await User.findById(userId).select('-password').lean();

  // if (!user) {
  //   throw createHttpError(404, 'User not found');
  // }

  // const filter = { ownerId: userId };
  // const totalArticles = await Article.countDocuments(filter);
  // const articles = await Article.find(filter)
  //   .populate('category')
  //   .sort({ createdAt: -1 })
  //   .skip((page - 1) * perPage)
  //   .limit(perPage)
  //   .lean();

  // const totalPages = Math.ceil(totalArticles / perPage);

  // res.status(200).json({
  //   user,
  //   articles,
  //   pagination: {
  //     page,
  //     perPage,
  //     totalItems: totalArticles,
  //     totalPages,
  //     hasPrevPage: page > 1,
  //     hasNextPage: page < totalPages,
  //   },
  // });
};
