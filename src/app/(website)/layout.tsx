import type { ReactNode } from "react";
import { SiteHeader } from "@/components/website/site-header";
import { SiteFooter } from "@/components/website/site-footer";
import { ConsultationCta } from "@/components/website/consultation-cta";
import "@/styles/website.css";

export default function WebsiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="website-shell" data-mode="light">
      <SiteHeader />
      <main id="main">
        {children}
        <ConsultationCta />
      </main>
      <SiteFooter />
    </div>
  );
}
