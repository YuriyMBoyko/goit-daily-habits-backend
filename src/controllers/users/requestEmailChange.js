import createHttpError from 'http-errors';
import handlebars from 'handlebars';
import fs from 'node:fs/promises';

import { User } from '../../models/user.js';
import { EmailVerification } from '../../models/emailVerification.js';
import { FIFTEEN_MINUTES } from '../../constants/time.js';
import { sendEmail } from '../../utils/sendMail.js';
import {
    generateVerificationToken,
    hashVerificationToken,
} from '../../utils/emailVerificationToken.js';

export const requestEmailChange = async (req, res) => {
    const { email } = req.body;
    const user = req.user;

    if (email === user.email.toLowerCase()) {
        throw createHttpError(400, 'New email must be different');
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
        throw createHttpError(409, 'Email already in use');
    }

    const token = generateVerificationToken();
    const tokenHash = hashVerificationToken(token);

    const templatePath = new URL(
        '../../templates/verify-email.html',
        import.meta.url,
    );

    const templateSource = await fs.readFile(templatePath, 'utf-8');
    const template = handlebars.compile(templateSource);

    const link = new URL('/verify-email', process.env.FRONTEND_DOMAIN);
    link.searchParams.set('token', token);

    const html = template({
        name: user.name,
        link: link.toString(),
    });

    await EmailVerification.findOneAndUpdate(
        { userId: user._id },
        {
            $set: {
                newEmail: email,
                tokenHash,
                expiresAt: new Date(Date.now() + FIFTEEN_MINUTES),
            },
        },
        {
            upsert: true,
            runValidators: true,
        },
    );

    try {
        await sendEmail({
            from: process.env.SMTP_FROM,
            to: email,
            subject: 'Підтвердження електронної пошти — Щоденці',
            html,
        });
    } catch {
        await EmailVerification.deleteOne({
            userId: user._id,
            tokenHash,
        });

        throw createHttpError(500, 'Failed to send verification email');
    }

    res.status(200).json({
        message: 'Verification email sent successfully',
    });
};