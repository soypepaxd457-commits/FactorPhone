"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function StoreMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/" || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(entries => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.setAttribute("data-store-entered", "");
        observer.unobserve(target);
      }
    }, { rootMargin: "0px 0px -24px" });

    document.querySelectorAll("[data-store-reveal]").forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
