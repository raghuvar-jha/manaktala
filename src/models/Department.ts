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
    key: { ...uniqueString, enum: departmentKeys },
    name: requiredString,
    slug: uniqueString,
    shortName: requiredString,
    intro: requiredString,
    accent: { ...requiredString, enum: ["blue", "rose"] },
    icon: requiredString,
    heroText: String,
    leadDoctor: { type: Schema.Types.ObjectId, ref: "Doctor", default: null },
    ...contentFields,
  },
  { timestamps: true },
);

export const DepartmentModel = defineModel("Department", schema);
