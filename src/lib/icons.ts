import {
  Baby,
  BedDouble,
  CircleDot,
  Droplet,
  Droplets,
  Eye,
  Flower2,
  Gauge,
  Glasses,
  HandHeart,
  HeartPulse,
  Microscope,
  ScanEye,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import type { iconNames } from "./validators";

/** Icon names stored in the database → components */
export const icons: Record<(typeof iconNames)[number], LucideIcon> = {
  Baby,
  BedDouble,
  CircleDot,
  Droplet,
  Droplets,
  Eye,
  Flower2,
  Gauge,
  Glasses,
  HandHeart,
  HeartPulse,
  Microscope,
  ScanEye,
  Sparkles,
};
