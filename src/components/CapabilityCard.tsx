import type { ReactNode } from 'react';

export function CapabilityCard({
  icon,
  title,
  description,
}: {
  icon: ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="space-y-4 rounded-lg border border-border bg-muted/20 p-6">
      {icon}
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="leading-relaxed text-muted-foreground">{description}</p>
    </div>
  );
}
