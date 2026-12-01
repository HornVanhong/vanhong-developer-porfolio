import { cn } from "@/lib/utils";
import { Reveal } from "@/components/shared/reveal";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  id: string;
}

/** Consistent vertical rhythm + max-width for every page section. */
export function Section({ id, className, children, ...props }: SectionProps) {
  return (
    <section id={id} className={cn("relative scroll-mt-20 overflow-x-clip py-20 md:py-32", className)} {...props}>
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
}

/** "// 01 — ABOUT" style heading with a gradient-highlighted word. */
export function SectionHeading({
  index,
  eyebrow,
  title,
  highlight,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <Reveal className={cn("mb-10 max-w-2xl sm:mb-14 md:mb-20", align === "center" && "mx-auto text-center")}>
      <p
        className={cn(
          "mb-4 flex items-center gap-3 font-mono text-xs tracking-wider text-neon",
          align === "center" && "justify-center",
        )}
      >
        <span className="rounded-md border border-neon/30 bg-neon/10 px-2 py-0.5">{index}</span>
        <span className="text-muted-foreground">{"//"}</span>
        <span>{eyebrow}</span>
      </p>
      <h2 className="text-[1.85rem] leading-[1.1] font-semibold tracking-tight text-balance sm:text-5xl md:text-6xl">
        {title} {highlight && <span className="text-gradient">{highlight}</span>}
      </h2>
      {description && (
        <p className="mt-4 text-[0.95rem] leading-relaxed text-pretty text-muted-foreground sm:mt-5 md:text-lg">{description}</p>
      )}
    </Reveal>
  );
}
