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
    slug: uniqueString,
    name: requiredString,
    department: { ...requiredString, enum: departmentKeys },
    role: requiredString,
    shortBio: String,
    qualifications: [String],
    experienceYears: Number,
    specialities: [String],
    // Personal figures (Dr. Karan only). Never hospital totals.
    stats: [{ _id: false, label: requiredString, value: requiredString }],
    awards: [{ type: Schema.Types.ObjectId, ref: "Award" }],
    photoUrl: String,
    externalUrl: String,
    opdNote: String,
    anchorId: requiredString,
    ...contentFields,
  },
  { timestamps: true },
);

export const DoctorModel = defineModel("Doctor", schema);
