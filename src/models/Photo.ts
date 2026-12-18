import { Schema } from "mongoose";
import { canShowPhoto } from "@/lib/photos";
import { peopleVisibleOptions, photoCategories } from "@/lib/validators";
import {
  contentFields,
  defineModel,
  requiredString,
  uniqueString,
} from "./define";

const schema = new Schema(
  {
    file: uniqueString,
    alt: requiredString,
    caption: requiredString,
    category: { ...requiredString, enum: photoCategories },
    peopleVisible: { ...requiredString, enum: peopleVisibleOptions },
    consentConfirmed: { type: Boolean, default: false },
    focalPoint: String,
    ...contentFields,
  },
  { timestamps: true },
);

// Saving can't publish a patient photo without consent. Updates skip this hook,
// so getPhotos() in lib/queries.ts checks consent again on every read.
schema.pre("validate", function () {
  if (!canShowPhoto(this)) this.isPublished = false;
});

export const PhotoModel = defineModel("Photo", schema);
