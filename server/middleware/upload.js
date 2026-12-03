
import multer from "multer";
import crypto from "crypto";
import fs from "fs";
import path from "path";

const uploadDir = path.resolve(
  process.env.UPLOAD_DIR || "./private-uploads"
);

fs.mkdirSync(uploadDir, { recursive: true });

const allowed = new Set([
  "application/pdf",
  "image/jpeg",
  "image/png"
]);

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    cb(null, crypto.randomUUID());
  }
});

const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024,
    files: 1
  },
  fileFilter: (req, file, cb) => {
    if (!allowed.has(file.mimetype)) {
      return cb(new Error("Unsupported document format"));
    }
    cb(null, true);
  }
});

export default upload;
export { uploadDir };
