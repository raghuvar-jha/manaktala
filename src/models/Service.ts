import { Schema } from "mongoose";
import { departmentKeys } from "@/lib/validators";
import { contentFields, defineModel, requiredString } from "./define";

const schema = new Schema(
  {
    department: { ...requiredString, enum: departmentKeys },
    slug: requiredString,
    title: requiredString,
    icon: requiredString,
    shortDescription: requiredString,
    details: [String],
    whoItsFor: String,
    whatToExpect: String,
    faqs: [{ _id: false, q: requiredString, a: requiredString }],
    needsReview: { type: Boolean, default: false },
    seo: { title: String, description: String },
    featured: { type: Boolean, default: false },
    ...contentFields,
  },
  { timestamps: true },
);
schema.index({ department: 1, slug: 1 }, { unique: true });

export const ServiceModel = defineModel("Service", schema);
