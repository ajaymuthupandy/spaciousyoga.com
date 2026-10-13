import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How spaciousyoga.com collects, uses and protects personal data from the contact form, newsletter signup and embedded videos, and how to reach us about it.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return <LegalPage slug="privacy-policy" />;
}
