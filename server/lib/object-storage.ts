import path from 'node:path';
import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { ClientError } from './client-error.js';

// Uploaded photos and videos are stored in Neon Object Storage instead of on
// the server's disk, because the hosting server's disk is wiped on restart.
// Neon Object Storage speaks the S3 protocol, which is why the settings use
// AWS_* names: that is just the S3 naming convention, nothing runs on AWS.
const endpoint = process.env.AWS_ENDPOINT_URL_S3;
const bucket = process.env.STORAGE_BUCKET;

const s3 = new S3Client({
  region: process.env.AWS_REGION,
  endpoint,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID ?? '',
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY ?? '',
  },
  // Neon only supports "path-style" addresses: <endpoint>/<bucket>/<file>
  forcePathStyle: true,
});

/**
 * Saves an uploaded file in the storage bucket and returns its public URL.
 * The file name follows the same `name-<timestamp>.ext` pattern as before.
 */
export async function uploadToStorage(
  file: Express.Multer.File,
  folder: 'images' | 'videos'
): Promise<string> {
  if (!endpoint || !bucket) {
    throw new ClientError(500, 'File storage is not configured on the server');
  }
  const fileExtension = path.extname(file.originalname);
  const fileName = path.basename(file.originalname, fileExtension);
  const key = `${folder}/${fileName}-${Date.now()}${fileExtension}`;

  await s3.send(
    new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      Body: file.buffer,
      // Tells the browser what kind of file this is (e.g. image/png, video/mp4)
      ContentType: file.mimetype,
    })
  );

  // The bucket is public-read, so this URL can go straight into <img>/<video>
  const encodedKey = key.split('/').map(encodeURIComponent).join('/');
  return `${endpoint.replace(/\/$/, '')}/${bucket}/${encodedKey}`;
}
