import multer from 'multer';
import createHttpError from 'http-errors';

const MAX_IMAGE_SIZE = 1024 * 1024;

const uploadImage = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_IMAGE_SIZE },
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith('image/')) {
      return cb(createHttpError(400, 'Only images allowed'));
    }
    cb(null, true);
  },
}).single('img');

export const uploadArticleImage = (req, res, next) => {
  uploadImage(req, res, (error) => {
    if (error instanceof multer.MulterError) {
      if (error.code === 'LIMIT_FILE_SIZE') {
        return next(createHttpError(413, 'Image must not exceed 1 MB'));
      }
      return next(createHttpError(400, error.message));
    }
    if (error) return next(error);
    if (!req.file) return next(createHttpError(400, 'Image is required'));
    next();
  });
};
