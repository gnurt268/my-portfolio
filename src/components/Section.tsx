import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function Section({
  id,
  title,
  children,
  className,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-24", className)}>
      <Reveal>
        <div className="mb-10 flex items-center gap-3">
          <span
            className="h-7 w-1.5 rounded-full"
            style={{ background: "linear-gradient(var(--primary), #a78bfa)" }}
          />
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
          <span
            className="h-px flex-1"
            style={{ background: "linear-gradient(to right, var(--card-border), transparent)" }}
          />
        </div>
      </Reveal>
      {children}
    </section>
  );
}
