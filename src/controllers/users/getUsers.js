import { User } from "../../models/user.js";

export const getUsers = async (req, res, next) => {
  try {
    const search = req.query.search?.trim() || '';
    const page = Number(req.query.page) || 1;
    const perPage = Number(req.query.perPage) || 10;
    const skip = (page - 1) * perPage;

/*    const usersQuery = User.find().select('_id name avatarUrl articlesAmount createdAt');*/

    const matchStage = {};
    if (search) {
      const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      matchStage.name = {$regexp: escapedSearch, $options: 'i'};
    }

    const [result] = await User.aggregate([
      // 1. Фільтруємо користувачів за іменем на самому початку
      { $match: matchStage },

      // 2. Розділяємо потік на два паралельні підзапити: загальна кількість та дані сторінки
      {
        $facet: {
          metadata: [{ $count: 'total' }],
          users: [
            { $sort: { articlesAmount: -1, _id: -1 } },
            { $skip: skip },
            { $limit: perPage },

            // 3. Підтягуємо ТІЛЬКИ опубліковані статті автора
            {
              $lookup: {
                from: 'articles',
                let: { userId: '$_id' },
                pipeline: [
                  {
                    $match: {
                      $expr: {
                        $and: [
                          { $eq: ['$ownerId', '$$userId'] },
/*                          { $eq: ['$isPublished', true] },*/
                        ],
                      },
                    },
                  },
                  // Залишаємо лише _id для економії пам'яті перед підрахунком
                  { $project: { _id: 1 } },
                ],
                as: 'publishedArticles',
              },
            },

            // 4. Додаємо поля з кількістю опублікованих та збережених статей
            {
              $addFields: {
                articlesAmount: { $size: '$publishedArticles' },
                savedArticlesAmount: {
                  $size: { $ifNull: ['$savedArticles', []] },
                },
              },
            },

            // 5. Видаляємо зайві та чутливі поля
            {
              $project: {
                publishedArticles: 0,
                password: 0,
                savedArticles: 0,
              },
            },
          ],
        },
      },

    ]);

    const totalUsers = result.metadata[0]?.total || 0;
    const totalPages = Math.ceil(totalUsers / perPage);

    res.status(200).json({
      page,
      perPage,
      totalUsers,
      totalPages,
      users: result.users,
    });
  } catch(error) {
    next(error);
  }
};