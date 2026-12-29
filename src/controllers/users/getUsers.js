import { User } from "../../models/user.js";

export const getUsers = async (req, res) => {
  const { search } = req.query;
  const page = Number(req.query.page) || 1;
  const perPage = Number(req.query.perPage) || 10;
  const skip = (page - 1) * perPage;

  const usersQuery = User.find().select('_id name avatarUrl articlesAmount createdAt');

  if (search) {
    const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    usersQuery.where('name').regex(new RegExp(escapedSearch, 'i'));
  }

  const [totalUsers, users] = await Promise.all([
    usersQuery.clone().countDocuments(),
    usersQuery.sort({ articlesAmount: -1, _id: -1 }).skip(skip).limit(perPage),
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