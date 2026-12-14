import { CartLink } from "./carrito/cart";
import { DeviceBrowser } from "./components/device-browser";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { CatalogSearch } from "./components/catalog-search";
import { ComparisonTray } from "./components/comparison-tray";
import { SelectionLinks } from "./components/selection-buttons";
import { ShopAssistant } from "./components/shopping-assistant";
import { StoreNavigation } from "./components/store-navigation";
import { StoreMotion } from "./components/store-motion";
import "./globals.css";
import "./store-motion.css";
import "./store-identity.css";
import "./components/orbis-poster.css";

export const metadata: Metadata = {
  title: "Factor Phone",
  description: "Explora celulares por marca, gama y presupuesto.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-DO" data-orbis-motion="on" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `(function(){const root=document.documentElement;try{if(location.pathname!=="/"||location.hash||sessionStorage.getItem("fp:orbis:welcome"))return;sessionStorage.setItem("fp:orbis:welcome","1");root.dataset.welcome="waiting";root.dataset.welcomeSince=String(performance.now());setTimeout(()=>{if(root.dataset.welcome==="waiting"){delete root.dataset.welcome;delete root.dataset.welcomeSince}},8000)}catch{}})()` }} />
      </head>
      <body>
        <a className="skip" href="#contenido">Saltar al contenido</a>
        <header className="site-header">
          <div className="shell header-row">
            <Link className="brand-logo header-wordmark" href="/">
              Factor Phone
            </Link>
            <StoreNavigation />
            <CatalogSearch />
            <nav className="tools" aria-label="Accesos de tienda">
              <SelectionLinks />
              <CartLink />
            </nav>
          </div>
        </header>
        <DeviceBrowser>{children}</DeviceBrowser>
        <StoreMotion />
        <ShopAssistant />
        <footer className="footer">
          <div className="shell">
            <Link className="brand-logo" href="/">
              Factor Phone
            </Link>
            <nav className="footer-links" aria-label="Información del sitio">
              <Link href="/celulares">Catálogo</Link><Link href="/comparar">Comparar</Link><Link href="/contacto">Contacto</Link><Link href="/legal/privacidad">Privacidad</Link><Link href="/legal/terminos">Términos</Link>
            </nav>
          </div>
        </footer>
        <ComparisonTray />
        
      </body>
    </html>
  );
}
