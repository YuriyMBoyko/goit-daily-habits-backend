import { Schema, model } from 'mongoose';

const emailVerificationSchema = new Schema(
    {
        userId: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            unique: true,
        },
        newEmail: {
            type: String,
            required: true,
            trim: true,
            lowercase: true,
        },
        tokenHash: {
            type: String,
            required: true,
            unique: true,
        },
        expiresAt: {
            type: Date,
            required: true,
            expires: 0,
        },
    },
    {
        collection: 'emailVerifications',
        timestamps: true,
        versionKey: false,
    },
);

export const EmailVerification = model(
    'EmailVerification',
    emailVerificationSchema,
);