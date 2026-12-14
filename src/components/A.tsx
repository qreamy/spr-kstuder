import Link from "next/link";
import type { ComponentProps } from "react";

/**
 * Intern länk. På Vercel: Next-länk utan förhämtning. I den statiska förhandsvisningen:
 * en vanlig <a>, så att varje sida laddas som en egen fil.
 */
export function A({ href, ...rest }: Omit<ComponentProps<"a">, "href"> & { href: string }) {
  if (process.env.NEXT_PUBLIC_STATIC_EXPORT === "1") return <a href={href} {...rest} />;
  return <Link href={href} prefetch={false} {...rest} />;
}
