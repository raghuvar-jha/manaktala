"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Photo } from "@/lib/validators";

export const categoryLabels: Record<Photo["category"], string> = {
  hospital: "Hospital",
  opd: "OPD",
  diagnostics: "Diagnostics",
  ot: "Operation theatre",
  wards: "Wards",
  services: "Services",
  team: "Our team",
};

type GalleryPhoto = Pick<
  Photo,
  "file" | "alt" | "caption" | "category" | "focalPoint"
>;

/** Photo grid with a category filter and a keyboard and swipe lightbox. */
export function GalleryGrid({ photos }: { photos: GalleryPhoto[] }) {
  const [category, setCategory] = useState<Photo["category"] | "all">("all");
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const swipeStart = useRef<number | null>(null);

  const categories = [...new Set(photos.map((p) => p.category))];
  const shown =
    category === "all" ? photos : photos.filter((p) => p.category === category);
  const current = open === null ? null : shown[open];

  const step = (by: number) =>
    setOpen((index) =>
      index === null ? null : (index + by + shown.length) % shown.length,
    );

  useEffect(() => {
    if (open === null) dialog.current?.close();
    else if (!dialog.current?.open) dialog.current?.showModal();
  }, [open]);

  return (
    <>
      {categories.length > 1 && (
        <div
          role="group"
          aria-label="Filter photos"
          className="flex flex-wrap gap-2"
        >
          {(["all", ...categories] as const).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={category === key}
              onClick={() => setCategory(key)}
              className="min-h-12 cursor-pointer rounded-full border border-line bg-white px-4 text-[14.5px] font-semibold text-navy-900 aria-pressed:border-blue-500 aria-pressed:bg-blue-50 aria-pressed:text-blue-600 md:min-h-10"
            >
              {key === "all" ? "All" : categoryLabels[key]}
            </button>
          ))}
        </div>
      )}

      <ul className="mt-6 grid grid-cols-2 gap-2.5 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
        {shown.map((photo, index) => (
          <li key={photo.file}>
            <button
              type="button"
              onClick={() => setOpen(index)}
              aria-label={`Open photo: ${photo.caption}. ${photo.alt}`}
              className="group block w-full cursor-zoom-in rounded-card text-left"
            >
              <span className="relative block aspect-square overflow-hidden rounded-card bg-sky">
                <Image
                  src={photo.file}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                  style={{ objectPosition: photo.focalPoint }}
                  className="object-cover photo-tone transition-transform duration-300 motion-safe:group-hover:scale-105"
                />
              </span>
              <span className="block px-1 pt-2 pb-1 text-[14.5px] leading-snug font-semibold text-navy-900">
                {photo.caption}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onClose={() => setOpen(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setOpen(null);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
        onTouchStart={(event) => {
          swipeStart.current = event.touches[0].clientX;
        }}
        onTouchEnd={(event) => {
          if (swipeStart.current === null) return;
          const moved = event.changedTouches[0].clientX - swipeStart.current;
          if (Math.abs(moved) > 50) step(moved < 0 ? 1 : -1);
          swipeStart.current = null;
        }}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-navy-900/95 text-white [--focus-ring:var(--color-white)] backdrop:bg-navy-900/80"
      >
        {current && (
          <figure className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-4 p-2 pl-5">
              <p className="text-sm" aria-live="polite">
                {(open ?? 0) + 1} of {shown.length}
              </p>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setOpen(null)}
                className="grid size-12 cursor-pointer place-items-center rounded-button"
              >
                <X aria-hidden className="size-6" />
              </button>
            </div>
            <div className="relative min-h-0 flex-1">
              <Image
                key={current.file}
                src={current.file}
                alt={current.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-3 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
              <NavButton label="Previous photo" onClick={() => step(-1)}>
                <ChevronLeft aria-hidden className="size-6" />
              </NavButton>
              <span className="text-center text-[15px]">
                {current.caption}
                <span className="block text-sm text-white/70">
                  {categoryLabels[current.category]}
                </span>
              </span>
              <NavButton label="Next photo" onClick={() => step(1)}>
                <ChevronRight aria-hidden className="size-6" />
              </NavButton>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}

function NavButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        "grid size-12 shrink-0 cursor-pointer place-items-center rounded-full bg-white/10 hover:bg-white/20",
      )}
    >
      {children}
    </button>
  );
}
