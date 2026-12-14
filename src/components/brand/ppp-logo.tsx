import { useBrand } from "@/context/brand";
import { brandMarkSvg } from "@/components/brand/brand-mark";

/**
 * The brand mark of the site being visited. Po Poulet keeps its artwork (ONE constant below); the franchise
 * brands picked by the domain (src/config/brands.ts) show their text-logo mark (brand-mark.ts).
 */
// 256 px derivative of the approved 2000 px original (public/brand/po-poulet-logo.png, kept for print
// and high-resolution use). The largest box below is 128 px tall, so 256 px covers 2x screens at 17 KB
// instead of 2.5 MB on every page.
const LOGO_SRC = "/brand/po-poulet-logo-256.webp";
const LOGO_PX = 256;

export type PPPLogoVariant = "header" | "footer" | "appIcon" | "promo" | "account";

const BOX: Record<PPPLogoVariant, string> = {
  header: "h-9 w-auto sm:h-10",
  footer: "h-12 w-auto",
  appIcon: "h-8 w-auto",
  promo: "h-24 w-auto sm:h-32",
  account: "h-14 w-auto",
};

const MARK_BOX: Record<PPPLogoVariant, string> = {
  header: "h-9 w-9 sm:h-10 sm:w-10",
  footer: "h-12 w-12",
  appIcon: "h-8 w-8",
  promo: "h-24 w-24 sm:h-32 sm:w-32",
  account: "h-14 w-14",
};

export function PPPLogo({
  variant = "header",
  className = "",
  withWordmark = false,
}: {
  variant?: PPPLogoVariant;
  className?: string;
  withWordmark?: boolean;
}) {
  const brand = useBrand();
  const isPPP = brand.id === "popoulet";
  return (
    <span className="flex items-center gap-2">
      {isPPP ? (
        <img
          src={LOGO_SRC}
          width={LOGO_PX}
          height={LOGO_PX}
          alt="Po Poulet"
          loading={variant === "header" ? "eager" : "lazy"}
          decoding="async"
          className={`${BOX[variant]} object-contain ${className}`}
        />
      ) : (
        <span
          className={`block shrink-0 [&>svg]:h-full [&>svg]:w-full ${MARK_BOX[variant]} ${className}`}
          // Built from the brand config only (no user input).
          dangerouslySetInnerHTML={{ __html: brandMarkSvg(brand) }}
        />
      )}
      {withWordmark && (
        <span className="font-display text-lg uppercase leading-none tracking-wide">
          {brand.name}
        </span>
      )}
    </span>
  );
}
