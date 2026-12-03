
import express from "express";
import User from "../models/User.js";
import Document from "../models/Document.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

router.use(protect, adminOnly);

router.get("/stats", async (req, res) => {
  try {
    const [users, documents, favorites] = await Promise.all([
      User.countDocuments(),
      Document.countDocuments({ isDeleted: false }),
      Document.countDocuments({ isFavorite: true, isDeleted: false })
    ]);

    res.json({ users, documents, favorites });
  } catch {
    res.status(500).json({ message: "Could not load statistics" });
  }
});

router.get("/users", async (req, res) => {
  const users = await User.find()
    .select("name email role isActive createdAt")
    .sort({ createdAt: -1 });

  res.json(users);
});

router.patch("/users/:id/status", async (req, res) => {
  if (typeof req.body.isActive !== "boolean") {
    return res.status(400).json({ message: "Invalid status" });
  }

  const user = await User.findByIdAndUpdate(
    req.params.id,
    { isActive: req.body.isActive },
    { new: true }
  ).select("name email role isActive");

  if (!user) return res.status(404).json({ message: "User not found" });

  res.json(user);
});

export default router;
