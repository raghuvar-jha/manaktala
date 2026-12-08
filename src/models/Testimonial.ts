import { Schema } from "mongoose";
import { departmentKeys } from "@/lib/validators";
import { contentFields, defineModel, requiredString } from "./define";

const schema = new Schema(
  {
    name: requiredString,
    department: { ...requiredString, enum: departmentKeys },
    treatment: String,
    rating: { type: Number, required: true, min: 1, max: 5 },
    quote: requiredString,
    consentOnFile: { type: Boolean, required: true, default: false },
    ...contentFields,
    // Opt in, and only with consent: lib/queries.ts checks both.
    isPublished: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export const TestimonialModel = defineModel("Testimonial", schema);
