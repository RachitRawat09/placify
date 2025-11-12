import mongoose from "mongoose";

const querySchema = new mongoose.Schema({
  company: String,
  position: String,
  reply: String,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Query", querySchema);
