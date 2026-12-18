"use client";

import "./globals.css";

/** Last resort when the root layout itself fails: no header or data here. */
export default function GlobalError({ retry }: { retry: () => void }) {
  return (
    <html lang="en-IN">
      <body>
        <main className="container-page section-y text-center">
          <h1 className="text-h2">Something went wrong</h1>
          <p className="mt-4">Please try again in a moment.</p>
          <button
            type="button"
            onClick={() => retry()}
            className="mt-7 h-12 cursor-pointer rounded-button bg-blue-500 px-6 font-semibold text-white"
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
