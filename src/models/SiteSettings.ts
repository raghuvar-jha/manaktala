import { Schema } from "mongoose";
import { defineModel, requiredString, uniqueString } from "./define";

const schema = new Schema(
  {
    // Always "site", so the unique index allows only one document.
    key: { ...uniqueString, enum: ["site"], default: "site" },
    name: requiredString,
    accreditation: requiredString,
    phone: requiredString,
    whatsapp: { type: String, default: null },
    email: { type: String, default: null },
    address: {
      street: requiredString,
      city: requiredString,
      state: requiredString,
      pincode: requiredString,
    },
    addressLandmark: { type: String, default: null },
    mapUrl: { type: String, default: null },
    opdHours: [
      {
        _id: false,
        days: requiredString,
        open: requiredString,
        close: requiredString,
      },
    ],
    socials: [{ _id: false, name: requiredString, url: requiredString }],
    stats: [
      {
        _id: false,
        value: { type: Schema.Types.Mixed, required: true },
        suffix: String,
        label: requiredString,
        from: Number,
      },
    ],
  },
  { timestamps: true },
);

export const SiteSettingsModel = defineModel("SiteSettings", schema);
