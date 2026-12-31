import { randomUUID } from "node:crypto";
import sharp from "sharp";
import { adminStorage } from "../config/firebase";
import consoleManager from "../utils/consoleManager";
import { RequestError } from "../utils/validate";

// What sharp calls a format, and what the stored file is called. SVG is left out: it can carry scripts.
const FORMATS = { jpeg: "jpg", png: "png", webp: "webp", avif: "avif", heif: "avif" };

export async function UploadImage(file, width, height) {
  if (typeof file?.arrayBuffer !== "function") throw new RequestError("Choose an image file.");

  let resized;
  try {
    const image = sharp(Buffer.from(await file.arrayBuffer()));
    if (!FORMATS[(await image.metadata()).format]) throw new Error("unsupported format");
    resized = await image.resize(width, height, { fit: "cover" }).toBuffer({ resolveWithObject: true });
  } catch {
    throw new RequestError("This image can't be used. Choose a JPG, PNG, WebP or AVIF file.");
  }

  // The name and type come from the checked image, never from what the browser sent.
  const extension = FORMATS[resized.info.format];
  const stored = adminStorage.bucket().file(`stall-craft/${Date.now()}_${randomUUID()}.${extension}`);
  await stored.save(resized.data, { resumable: false, contentType: `image/${extension === "jpg" ? "jpeg" : extension}` });
  const [url] = await stored.getSignedUrl({ action: "read", expires: "03-09-2491" });
  return url;
}

function storedPath(url) {
  const { hostname, pathname } = new URL(url);
  if (pathname.includes("/o/")) return decodeURIComponent(pathname.split("/o/")[1]);
  if (hostname === "storage.googleapis.com") return decodeURIComponent(pathname.split("/").slice(2).join("/"));
  throw new Error("Unknown image address");
}

const removeImage = (url) => adminStorage.bucket().file(storedPath(url)).delete({ ignoreNotFound: true });

/** Saves the new image first and only then removes the old one, so a failed upload loses nothing. */
export async function ReplaceImage(file, oldImageUrl, width, height) {
  if (!file) {
    if (oldImageUrl) await removeImage(oldImageUrl);
    return null;
  }
  const url = await UploadImage(file, width, height);
  if (oldImageUrl) {
    await removeImage(oldImageUrl).catch((error) => consoleManager.warn("Old image was not removed:", error.message));
  }
  return url;
}
