import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center text-foreground">
      <div className="space-y-8">
        <div className="space-y-4">
          <h1 className="font-mono text-8xl font-black text-accent md:text-9xl">
            404
          </h1>
          <h2 className="text-2xl font-bold text-balance md:text-3xl">
            Page not found
          </h2>
          <p className="mx-auto max-w-md text-lg leading-relaxed text-muted-foreground">
            The page you&apos;re looking for doesn&apos;t exist or has been
            moved. Let&apos;s get you back on track.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="rounded-full bg-foreground px-8 py-4 font-bold text-background transition-colors hover:bg-foreground/90 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
          >
            Go Home
          </Link>
          <Link
            href="/projects"
            className="rounded-full border border-border bg-muted/50 px-8 py-4 font-bold transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
          >
            View Projects
          </Link>
        </div>

        <p className="text-sm text-muted-foreground">
          Or use the command palette{' '}
          <kbd className="rounded-md border border-border bg-muted px-2 py-1 font-mono text-xs">
            Ctrl+K
          </kbd>{' '}
          to navigate.
        </p>
      </div>
    </main>
  );
}
