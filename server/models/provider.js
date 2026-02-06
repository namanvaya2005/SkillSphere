import mongoose from "mongoose";

const providerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    skill: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Skill",
      required: true
    },
    location: {
      type: String
    },
    phone: {
      type: String
    },
    rating: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

export default mongoose.model("Provider", providerSchema);
