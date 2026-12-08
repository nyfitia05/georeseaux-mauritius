/**
 * Pré-rendu du contenu des pages (utilisé uniquement au moment du build par
 * scripts/prerender-seo.mjs, jamais dans le navigateur).
 *
 * Fabrique le HTML complet d'une page pour que Google reçoive tout le texte
 * dès le premier chargement, au lieu d'une page vide remplie ensuite par le
 * JavaScript. Le site affiché aux visiteurs ne change pas : main.tsx
 * reconstruit la page normalement une fois le JavaScript chargé.
 */
import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";
import { routerBasename } from "./lib/lang";

export function render(url: string): string {
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={url} basename={routerBasename}>
        <App />
      </StaticRouter>
    </React.StrictMode>,
  );
}
