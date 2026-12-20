import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
    secure: true,
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const saveAvatarToCloudinary = (buffer, userId) => {
    return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
            {
                folder: 'daily-habits/avatars',
                public_id: `avatar_${userId}`,
                resource_type: 'image',
                overwrite: true,
                transformation: [
                    { width: 500, height: 500, crop: 'fill', gravity: 'auto' },
                ],
            },
            (error, result) => {
                if (error) {
                    return reject(error);
                }

                resolve(result);
            },
        );

        uploadStream.end(buffer);
    });
};

export const deleteAvatarFromCloudinary = async (userId) => {
    return cloudinary.uploader.destroy(
        `daily-habits/avatars/avatar_${userId}`,
        { invalidate: true },
    );
};