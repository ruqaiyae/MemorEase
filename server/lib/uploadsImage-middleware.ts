import multer from 'multer';

// Keep the uploaded image in memory (not on disk) so the route can send it
// straight to object storage. The server's disk is wiped on restart.
const storage = multer.memoryStorage();

export const uploadsImageMiddleware = multer({
  storage,
  limits: {
    fieldSize: 8 * 1024 * 1024,
  },
});
