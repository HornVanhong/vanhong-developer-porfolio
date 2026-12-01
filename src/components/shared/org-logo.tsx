import Image from "next/image";

import { cn } from "@/lib/utils";

/** Organisation logo on a light tile so brand colours stay legible in both themes. */
export function OrgLogo({
  src,
  alt,
  size = 48,
  className,
}: {
  src: string;
  alt: string;
  size?: number;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "relative grid shrink-0 place-items-center overflow-hidden rounded-xl border border-border bg-white p-1.5 shadow-sm",
        className,
      )}
      style={{ width: size, height: size }}
    >
      <Image src={src} alt={alt} width={size * 2} height={size * 2} className="size-full object-contain" />
    </span>
  );
}
