import createHttpError from 'http-errors';
import { User } from '../../models/user.js';
import {
    saveAvatarToCloudinary,
    deleteAvatarFromCloudinary,
} from '../../utils/saveAvatarToCloudinary.js';

export const updateCurrentUser = async (req, res) => {
    const { name, removeAvatar } = req.body ?? {};
    const userId = req.user._id;

    if (!name && !req.file && !removeAvatar) {
        throw createHttpError(400, 'No data to update');
    }

    if (req.file && removeAvatar) {
        throw createHttpError(400, 'Cannot upload and remove avatar simultaneously');
    }

    const updateData = {};

    if (name) {
        updateData.name = name;
    }

    if (req.file) {
        const result = await saveAvatarToCloudinary(req.file.buffer, userId);
        updateData.avatarUrl = result.secure_url;
    }

    if (removeAvatar) {
        if (req.user.avatarUrl) {
            await deleteAvatarFromCloudinary(userId);
        }

        updateData.avatarUrl = '';
    }

    const updatedUser = await User.findByIdAndUpdate(
        userId,
        { $set: updateData },
        {
            returnDocument: 'after',
            runValidators: true,
        },
    );

    if (!updatedUser) {
        throw createHttpError(404, 'User not found');
    }

    res.status(200).json(updatedUser);
};