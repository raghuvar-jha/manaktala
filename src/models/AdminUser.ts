import { Schema } from "mongoose";
import { adminRoles } from "@/lib/validators";
import { defineModel, requiredString, uniqueString } from "./define";

const schema = new Schema(
  {
    email: { ...uniqueString, lowercase: true },
    // Left out of query results unless asked for with .select("+passwordHash")
    passwordHash: { type: String, required: true, select: false },
    name: requiredString,
    role: { ...requiredString, enum: adminRoles, default: "staff" },
  },
  { timestamps: true },
);

export const AdminUserModel = defineModel("AdminUser", schema);
