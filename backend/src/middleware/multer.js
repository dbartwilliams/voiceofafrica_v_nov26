import multer from 'multer';

export const upload = multer({
  storage: multer.memoryStorage(), // or diskStorage if you stayed local
});