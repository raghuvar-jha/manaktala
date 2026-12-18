import { Schema } from "mongoose";
import { departmentKeys, facilityCategories } from "@/lib/validators";
import {
  contentFields,
  defineModel,
  requiredString,
  uniqueString,
} from "./define";

const schema = new Schema(
  {
    title: requiredString,
    slug: uniqueString,
    description: requiredString,
    icon: requiredString,
    category: { ...requiredString, enum: facilityCategories },
    department: { ...requiredString, enum: [...departmentKeys, "both"] },
    photo: { type: Schema.Types.ObjectId, ref: "Photo", default: null },
    ...contentFields,
  },
  { timestamps: true },
);

export const FacilityModel = defineModel("Facility", schema);
