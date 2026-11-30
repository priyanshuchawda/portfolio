/* eslint-disable @next/next/no-html-link-for-pages */
'use client';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" className="dark">
      <body className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center text-foreground antialiased">
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="font-mono text-6xl font-black text-accent md:text-8xl">
              Oops
            </h1>
            <h2 className="text-2xl font-bold text-balance md:text-3xl">
              Something went wrong
            </h2>
            <p className="mx-auto max-w-md text-lg leading-relaxed text-muted-foreground">
              An unexpected error occurred. Don&apos;t worry, you can try again.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => reset()}
              className="rounded-full bg-foreground px-8 py-4 font-bold text-background transition-colors hover:bg-foreground/90 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
            >
              Try Again
            </button>
            <a
              href="/"
              className="rounded-full border border-border bg-muted/50 px-8 py-4 font-bold transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
            >
              Go Home
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
