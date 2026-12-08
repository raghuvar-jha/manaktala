import { Schema } from "mongoose";
import { departmentKeys } from "@/lib/validators";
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
    department: { ...requiredString, enum: [...departmentKeys, "both"] },
    imageUrl: String,
    ...contentFields,
  },
  { timestamps: true },
);

export const FacilityModel = defineModel("Facility", schema);
