import mongoose from "mongoose";

const ContentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  trending: {
    type: String,
    required: true
  },
  language: {
    type: String,
    required: true
  },
  writingStyle: {
    type: String,
    required: true
  },
  platform: {
    type: String,
    required: true
  },
  videoLength: {
    type: String, 
    required: true
  },
  numberOfVariations: {
    type: Number,
    required: true
  },
  trendingKeywords: {
    type: String,
    required: true
  },
  content: {
    type: String,
    required: true
  },
  response: {
    type: [String],
    required: true
  }
}, {
  timestamps: true
});

const contentModel = mongoose.model("content", ContentSchema);

export default contentModel;
