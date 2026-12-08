import { Schema } from "mongoose";
import {
  contentFields,
  defineModel,
  requiredString,
  uniqueString,
} from "./define";

const schema = new Schema(
  {
    slug: uniqueString,
    title: requiredString,
    organisation: String,
    year: Number,
    description: String,
    recipient: { type: Schema.Types.ObjectId, ref: "Doctor", required: true },
    imageUrl: String,
    ...contentFields,
  },
  { timestamps: true },
);

export const AwardModel = defineModel("Award", schema);
