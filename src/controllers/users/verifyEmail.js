import createHttpError from 'http-errors';

import { User } from '../../models/user.js';
import { EmailVerification } from '../../models/emailVerification.js';
import { hashVerificationToken } from '../../utils/emailVerificationToken.js';

export const verifyEmail = async (req, res) => {
    const { token } = req.body;
    const userId = req.user._id;

    const tokenHash = hashVerificationToken(token);

    const verification = await EmailVerification.findOneAndDelete({
        userId,
        tokenHash,
        expiresAt: { $gt: new Date() },
    });

    if (!verification) {
        throw createHttpError(401, 'Invalid or expired token');
    }

    const existingUser = await User.findOne({
        email: verification.newEmail,
    });

    if (existingUser) {
        throw createHttpError(409, 'Email already in use');
    }

    try {
        const updatedUser = await User.findByIdAndUpdate(
            userId,
            { $set: { email: verification.newEmail } },
            {
                returnDocument: 'after',
                runValidators: true,
            },
        );

        if (!updatedUser) {
            throw createHttpError(404, 'User not found');
        }
    } catch (error) {
        if (error.code === 11000) {
            throw createHttpError(409, 'Email already in use');
        }

        throw error;
    }

    res.status(200).json({
        message: 'Email verified successfully',
    });
};