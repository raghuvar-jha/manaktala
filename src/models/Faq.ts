import { Schema } from "mongoose";
import { departmentKeys } from "@/lib/validators";
import { contentFields, defineModel, requiredString } from "./define";

const schema = new Schema(
  {
    question: requiredString,
    answer: requiredString,
    department: { ...requiredString, enum: [...departmentKeys, "general"] },
    needsReview: { type: Boolean, default: true },
    ...contentFields,
  },
  { timestamps: true },
);

export const FaqModel = defineModel("Faq", schema);
