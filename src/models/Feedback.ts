import { Schema } from "mongoose";
import { departmentKeys, feedbackStatuses } from "@/lib/validators";
import { defineModel, requiredString } from "./define";

const schema = new Schema(
  {
    name: requiredString,
    phone: String,
    email: String,
    department: { type: String, enum: departmentKeys },
    rating: { type: Number, min: 1, max: 5 },
    message: { ...requiredString, maxlength: 1000 },
    status: { type: String, enum: feedbackStatuses, default: "new" },
  },
  { timestamps: true },
);
schema.index({ status: 1, createdAt: -1 });

export const FeedbackModel = defineModel("Feedback", schema);
