import { User } from "../../models/user.js";

export const getUsers = async (req, res) => {
  const { search } = req.query;
  const page = Number(req.query.page) || 1;
  const perPage = Number(req.query.perPage) || 10;
  const skip = (page - 1) * perPage;

  // публичный эндпоинт: никакого req.user, и только публичные поля
  const usersQuery = User.find().select('name avatarUrl createdAt');

  if (search) {
    usersQuery.where('name').regex(new RegExp(search, 'i'));
  }

  const [totalUsers, users] = await Promise.all([
    usersQuery.clone().countDocuments(),
    usersQuery.skip(skip).limit(perPage),
  ]);

  const totalPages = Math.ceil(totalUsers / perPage);

  res.status(200).json({
    page,
    perPage,
    totalUsers,
    totalPages,
    users,
  });
};