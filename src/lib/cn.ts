import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// tailwind-merge can't see our @theme tokens. Without this it would read
// `text-h2` as a colour and drop it next to `text-navy-900`.
// Keep in sync with src/app/globals.css.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["display", "h2", "h3", "card-title", "stat", "body", "label"],
      radius: [
        "input",
        "button",
        "tile",
        "card",
        "booking",
        "panel",
        "band",
        "hero",
      ],
      shadow: ["card", "float", "blue-btn", "rose-btn"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
