import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Site Notice",
  description: "Site notice (Impressum) for spaciousyoga.com.",
  alternates: { canonical: "/site-notice" },
};

export default function SiteNoticePage() {
  return <LegalPage slug="site-notice" />;
}
