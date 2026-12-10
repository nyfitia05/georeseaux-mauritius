import { t } from "@/lib/lang";

/**
 * Réseaux sociaux : barre fixe à gauche, même modèle que Water Leak Group et
 * Water Leak Expert (ici en jaune Georeseaux). Liens du groupe Water Leak —
 * à remplacer si Georeseaux Mauritius a ses propres pages.
 */
const links = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61595195746000",
    path: "M24 12.07C24 5.41 18.63 0 12 0S0 5.41 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.69.24 2.69.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/water-leak-group/",
    path: "M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z",
  },
  {
    // Pas de WhatsApp sur ce numéro : bouton d'appel (déc. 2026)
    label: "Phone",
    href: "tel:+2306500707",
    path: "M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z",
  },
];

export function SocialBar() {
  return (
    <aside
      aria-label={t("Réseaux sociaux", "Social media")}
      className="fixed left-0 top-1/2 z-40 flex -translate-y-1/2 flex-col overflow-hidden rounded-r-[10px] bg-yellow-500 shadow-[0_6px_20px_rgba(16,29,64,0.18)] print:hidden"
    >
      {links.map((l, i) => {
        const label = l.href.startsWith("tel:") ? t("Appeler le +230 650 0707", "Call +230 650 0707") : l.label;
        return (
        <a
          key={l.label}
          href={l.href}
          {...(l.href.startsWith("tel:") ? {} : { target: "_blank", rel: "noopener" })}
          aria-label={label}
          title={label}
          className={
            "flex h-9 w-9 items-center justify-center text-blue-900 transition-colors hover:bg-blue-600 hover:text-white focus-visible:bg-blue-600 focus-visible:text-white sm:h-[42px] sm:w-[42px]" +
            (i > 0 ? " border-t border-black/10" : "")
          }
        >
          <svg viewBox="0 0 24 24" aria-hidden className="h-[17px] w-[17px] sm:h-5 sm:w-5">
            <path fill="currentColor" d={l.path} />
          </svg>
        </a>
        );
      })}
    </aside>
  );
}
