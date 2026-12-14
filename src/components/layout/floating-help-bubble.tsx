import { Link } from "@tanstack/react-router";
import { MessageCircleQuestion } from "lucide-react";
import { usePPP } from "@/context/ppp-store";

/** Floating support shortcut. On phones it sits above the fixed order dock. */
export function FloatingHelpBubble() {
  const { t } = usePPP();
  return (
    <Link
      to="/help"
      aria-label={t("Need help?", "Besoin d'aide?", "¿Necesitas ayuda?")}
      className="fixed right-4 bottom-[calc(env(safe-area-inset-bottom)+5.75rem)] z-40 inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 py-3 text-sm font-semibold text-foreground shadow-xl transition hover:border-primary focus-ppp lg:bottom-6"
    >
      <MessageCircleQuestion className="h-5 w-5 text-primary" aria-hidden="true" />
      <span>{t("Need help?", "Besoin d'aide?", "¿Necesitas ayuda?")}</span>
    </Link>
  );
}
