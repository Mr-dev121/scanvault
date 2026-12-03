
import mongoose from "mongoose";

const documentSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    index: true
  },
  name: {
    type: String,
    required: true
  },
  originalName: String,
  mimeType: String,
  size: Number,
  storageKey: {
    type: String,
    required: true,
    unique: true
  },
  folder: {
    type: String,
    default: "General"
  },
  isFavorite: {
    type: Boolean,
    default: false
  },
  isDeleted: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

documentSchema.index({ user: 1, createdAt: -1 });

export default mongoose.model("Document", documentSchema);
