import { Schema } from "mongoose";
import {
  contentFields,
  defineModel,
  requiredString,
  uniqueString,
} from "./define";

const schema = new Schema(
  {
    name: requiredString,
    slug: uniqueString,
    purpose: requiredString,
    photo: { type: Schema.Types.ObjectId, ref: "Photo", default: null },
    // Service slugs
    services: [String],
    featured: { type: Boolean, default: false },
    ...contentFields,
  },
  { timestamps: true },
);

export const EquipmentModel = defineModel("Equipment", schema);
