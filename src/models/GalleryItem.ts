import { Schema } from "mongoose";
import { contentFields, defineModel, requiredString } from "./define";

const schema = new Schema(
  {
    imageUrl: requiredString,
    alt: requiredString,
    category: {
      ...requiredString,
      enum: ["hospital", "eye-ot", "maternity", "events", "awards"],
    },
    ...contentFields,
  },
  { timestamps: true },
);

export const GalleryItemModel = defineModel("GalleryItem", schema);
