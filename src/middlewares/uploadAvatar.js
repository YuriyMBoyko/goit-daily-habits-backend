import multer from 'multer';
import createHttpError from 'http-errors';

const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 2 * 1024 * 1024,
    },
    fileFilter: (req, file, cb) => {
        if (!file.mimetype.startsWith('image/')) {
            return cb(createHttpError(400, 'Only images allowed'));
        }

        cb(null, true);
    },
}).single('avatar');

export const uploadAvatar = (req, res, next) => {
    upload(req, res, (error) => {
        if (error instanceof multer.MulterError) {
            if (error.code === 'LIMIT_FILE_SIZE') {
                return next(createHttpError(413, 'Image must not exceed 2 MB'));
            }

            return next(createHttpError(400, error.message));
        }

        if (error) {
            return next(error);
        }

        next();
    });
};