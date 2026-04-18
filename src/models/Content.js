import mongoose from "mongoose";

const ContentSchema = new mongoose.Schema(
  {
    key: { type: String, unique: true, required: true },
    data: { type: mongoose.Schema.Types.Mixed, required: true }
  },
  { timestamps: true }
);

export default mongoose.models.Content || mongoose.model("Content", ContentSchema);
