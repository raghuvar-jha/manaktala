import type { departmentKeys } from "./validators";

export type Department = (typeof departmentKeys)[number];

/** Every department-specific colour lives here: Eye Care blue, Maternity rose. */
export const accents = {
  eye: {
    button: "primary",
    tile: "bg-blue-50 text-blue-500",
    tileSolid: "bg-blue-500 text-white",
    icon: "text-blue-500",
    label: "text-blue-600",
    pill: "bg-blue-50 text-blue-600",
    panel: "border-blue-100 from-blue-50 to-sky",
    chipHover: "hover:border-blue-500",
    photo: "from-blue-50 to-blue-100",
    facility: "from-blue-500 to-navy-900",
    facilityLight: "from-blue-300 to-blue-600",
    choice: "has-checked:border-blue-500 has-checked:bg-blue-50",
    band: "from-blue-500 to-blue-700",
    bandButton: "",
  },
  maternity: {
    button: "maternity",
    tile: "bg-rose-50 text-rose-500",
    tileSolid: "bg-rose-500 text-white",
    icon: "text-rose-500",
    label: "text-rose-600",
    pill: "bg-rose-50 text-rose-600",
    panel: "border-rose-100 from-rose-50 to-white",
    chipHover: "hover:border-rose-500",
    photo: "from-rose-50 to-rose-100",
    facility: "from-rose-300 to-rose-600",
    facilityLight: "from-rose-500 to-rose-600",
    choice: "has-checked:border-rose-500 has-checked:bg-rose-50",
    // rose-600, not 500: white text on rose-500 fails AA contrast.
    band: "from-rose-600 to-navy-700",
    bandButton: "text-rose-600 hover:bg-rose-50 hover:text-rose-600",
  },
} as const;
