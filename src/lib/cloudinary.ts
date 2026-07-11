import { v2 as cloudinary } from "cloudinary";

export function configureCloudinary(): boolean {
  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;
  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
    return false;
  }
  cloudinary.config({
    cloud_name: CLOUDINARY_CLOUD_NAME,
    api_key: CLOUDINARY_API_KEY,
    api_secret: CLOUDINARY_API_SECRET,
    secure: true,
  });
  return true;
}

export function getCloudinaryUrl(publicId: string, options?: { width?: number; quality?: number }) {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? process.env.CLOUDINARY_CLOUD_NAME;
  if (!cloudName) return publicId;
  const w = options?.width ?? 800;
  const q = options?.quality ?? 80;
  return `https://res.cloudinary.com/${cloudName}/image/upload/w_${w},q_${q},f_auto/${publicId}`;
}

export { cloudinary };
