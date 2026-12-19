export const getCurrentUser = async (req, res) => {
  const user = req.user.toObject({ versionKey: false });

  for (const field of [
    'password',
    'passwordHash',
    'hashedPassword',
    'accessToken',
    'refreshToken',
  ]) {
    delete user[field];
  }

  res.status(200).json({ user });
};
