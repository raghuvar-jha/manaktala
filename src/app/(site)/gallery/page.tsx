import type { Metadata } from "next";
import { Images } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { Button } from "@/components/ui/Button";
import { DevNote } from "@/components/ui/DraftNotice";
import { crumbsTo, PageHeader } from "@/components/ui/PageHeader";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { getPhotos } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description: "Photos of Manaktala Eye & Maternity Home, Arya Nagar, Meerut.",
  alternates: { canonical: "/gallery" },
};

const crumbs = crumbsTo("Gallery", "/gallery");

export default async function GalleryPage() {
  const photos = await getPhotos();
  return (
    <>
      <JsonLd graph={[breadcrumbJsonLd(crumbs)]} />
      <PageHeader
        crumbs={crumbs}
        tag="Gallery"
        icon={Images}
        title="Photo gallery"
        lead={photos.length ? "A look around our hospital." : undefined}
      />
      <div className="container-page section-y">
        {photos.length > 0 ? (
          <GalleryGrid
            photos={photos.map(
              ({ file, alt, caption, category, focalPoint }) => ({
                file,
                alt,
                caption,
                category,
                focalPoint,
              }),
            )}
          />
        ) : (
          <div className="mx-auto max-w-[560px] text-center">
            <p className="text-[17px]">
              We&apos;re adding photos of the hospital soon.
            </p>
            <Button href="/facilities" variant="outline" className="mt-5">
              See our facilities
            </Button>
            <div className="mt-6">
              <DevNote>
                TODO(content): photos from the hospital (CONTENT.md §12)
              </DevNote>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
