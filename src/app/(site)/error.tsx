"use client";

import { useEffect } from "react";
import { Home, RotateCw } from "lucide-react";
import { Button } from "@/components/ui/Button";

/** Inside the site layout, so the header's phone number stays visible. */
export default function SiteError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  /** Fetches the page again; reset() would only re-render the same data. */
  retry: () => void;
}) {
  useEffect(() => {
    // The digest links this to the server log without exposing details.
    console.error(`Page error${error.digest ? ` ${error.digest}` : ""}`);
  }, [error]);

  return (
    <div className="container-page section-y">
      <div className="mx-auto max-w-[640px] text-center">
        <h1 className="text-h2">Something went wrong</h1>
        <p className="mt-4 text-ink/85">
          This page didn&apos;t load properly. Please try again, or call us
          using the number at the top of the page.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Button onClick={() => retry()} icon={RotateCw}>
            Try again
          </Button>
          <Button href="/" variant="outline" icon={Home}>
            Go to the home page
          </Button>
        </div>
      </div>
    </div>
  );
}
