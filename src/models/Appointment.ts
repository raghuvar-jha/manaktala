import { Schema } from "mongoose";
import {
  appointmentSlots,
  appointmentSources,
  appointmentStatuses,
  departmentKeys,
} from "@/lib/validators";
import { defineModel, requiredString } from "./define";

const schema = new Schema(
  {
    name: requiredString,
    phone: { ...requiredString, match: /^[6-9]\d{9}$/ },
    email: String,
    department: { ...requiredString, enum: departmentKeys },
    // Null means "Any available"
    doctor: { type: Schema.Types.ObjectId, ref: "Doctor", default: null },
    service: { type: Schema.Types.ObjectId, ref: "Service", default: null },
    // A calendar day, YYYY-MM-DD. A Date could shift by a day between time zones.
    preferredDate: { ...requiredString, match: /^\d{4}-\d{2}-\d{2}$/ },
    preferredSlot: { type: String, enum: appointmentSlots },
    message: { type: String, maxlength: 500 },
    consent: {
      type: Boolean,
      required: true,
      validate: (value: boolean) => value === true,
    },
    status: { type: String, enum: appointmentStatuses, default: "new" },
    notes: String,
    source: { ...requiredString, enum: appointmentSources },
    utm: { source: String, medium: String, campaign: String },
  },
  { timestamps: true },
);
schema.index({ status: 1, createdAt: -1 });
schema.index({ department: 1, preferredDate: 1 });
schema.index({ phone: 1 });

export const AppointmentModel = defineModel("Appointment", schema);
