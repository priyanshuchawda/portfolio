import Link from 'next/link';

interface CTAAction {
  label: string;
  href: string;
  external?: boolean;
}

export function CTASection({
  title,
  description,
  primary,
  secondary,
}: {
  title: string;
  description: string;
  primary: CTAAction;
  secondary?: CTAAction;
}) {
  return (
    <section className="space-y-6 rounded-lg border border-border/50 bg-muted/10 px-6 py-12 text-center">
      <div className="space-y-3">
        <h2 className="text-3xl font-bold text-balance">{title}</h2>
        <p className="mx-auto max-w-2xl text-muted-foreground">{description}</p>
      </div>
      <div className="flex flex-wrap justify-center gap-4">
        {primary.external ? (
          <a
            href={primary.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-foreground px-8 py-3 font-bold text-background transition-colors hover:bg-foreground/90 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
          >
            {primary.label}
          </a>
        ) : (
          <Link
            href={primary.href}
            className="rounded-full bg-foreground px-8 py-3 font-bold text-background transition-colors hover:bg-foreground/90 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
          >
            {primary.label}
          </Link>
        )}
        {secondary ? (
          secondary.external ? (
            <a
              href={secondary.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-border bg-muted/50 px-8 py-3 font-bold transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
            >
              {secondary.label}
            </a>
          ) : (
            <Link
              href={secondary.href}
              className="rounded-full border border-border bg-muted/50 px-8 py-3 font-bold transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
            >
              {secondary.label}
            </Link>
          )
        ) : null}
      </div>
    </section>
  );
}
