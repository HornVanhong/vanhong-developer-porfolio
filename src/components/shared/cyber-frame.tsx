import { cn } from "@/lib/utils";

/**
 * Gradient hairline border around its children — a subtle "highlighted card" frame.
 * (Kept under the CyberFrame name so existing imports keep working.)
 */
export function CyberFrame({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
  size?: number;
}) {
  return (
    <div
      className={cn(
        "relative rounded-[calc(var(--radius)*1.6)] bg-gradient-to-br from-neon/45 via-border to-neon-2/40 p-px",
        className,
      )}
    >
      {children}
    </div>
  );
}
