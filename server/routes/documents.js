
import express from "express";
import fs from "fs/promises";
import path from "path";
import Document from "../models/Document.js";
import { protect } from "../middleware/auth.js";
import upload, { uploadDir } from "../middleware/upload.js";

const router = express.Router();

router.use(protect);

router.get("/", async (req, res) => {
  try {
    const docs = await Document.find({
      user: req.user._id,
      isDeleted: false
    }).sort({ createdAt: -1 });

    res.json(docs);
  } catch {
    res.status(500).json({ message: "Could not fetch documents" });
  }
});

router.post("/upload", (req, res, next) => {
  upload.single("document")(req, res, err => {
    if (err) return res.status(400).json({ message: err.message });
    next();
  });
}, async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Select a document" });
    }

    const doc = await Document.create({
      user: req.user._id,
      name: path.basename(req.file.originalname, path.extname(req.file.originalname)),
      originalName: req.file.originalname,
      mimeType: req.file.mimetype,
      size: req.file.size,
      storageKey: req.file.filename
    });

    res.status(201).json(doc);
  } catch {
    if (req.file?.path) await fs.unlink(req.file.path).catch(() => {});
    res.status(500).json({ message: "Upload failed" });
  }
});

router.get("/:id/download", async (req, res) => {
  try {
    const doc = await Document.findOne({
      _id: req.params.id,
      user: req.user._id,
      isDeleted: false
    });

    if (!doc) return res.status(404).json({ message: "Document not found" });

    const filePath = path.join(uploadDir, doc.storageKey);

    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Content-Type", "application/octet-stream");
    res.download(filePath, doc.originalName);
  } catch {
    res.status(500).json({ message: "Download failed" });
  }
});

router.patch("/:id/favorite", async (req, res) => {
  const doc = await Document.findOne({
    _id: req.params.id,
    user: req.user._id,
    isDeleted: false
  });

  if (!doc) return res.status(404).json({ message: "Document not found" });

  doc.isFavorite = !doc.isFavorite;
  await doc.save();

  res.json(doc);
});

router.delete("/:id", async (req, res) => {
  const doc = await Document.findOne({
    _id: req.params.id,
    user: req.user._id,
    isDeleted: false
  });

  if (!doc) return res.status(404).json({ message: "Document not found" });

  doc.isDeleted = true;
  await doc.save();

  res.json({ message: "Document moved to trash" });
});

export default router;
