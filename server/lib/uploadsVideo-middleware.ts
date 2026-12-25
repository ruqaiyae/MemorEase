import multer from 'multer';

// Keep the uploaded video in memory (not on disk) so the route can send it
// straight to object storage. The server's disk is wiped on restart.
const storage = multer.memoryStorage();

export const uploadsVideoMiddleware = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024,
  },
});
