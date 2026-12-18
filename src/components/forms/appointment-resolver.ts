import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { appointmentSchema } from "@/lib/validators";

// Brings in Zod, so AppointmentForm loads this file only when it first validates.

// The visitor fills these in; source and utm are added when sending.
const formSchema = appointmentSchema.omit({ source: true, utm: true });
export type FormOutput = z.output<typeof formSchema>;

export const appointmentResolver = zodResolver(formSchema);
