import type { Metadata } from "next";
import { TextPage } from "@/components/layout/TextPage";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms",
  description: "Simple terms for using this website and the book Shield Up.",
  alternates: { canonical: "/terms/" },
};

export default function TermsPage() {
  return (
    <TextPage
      title="Terms"
      updated="26 December 2026"
      sections={[
        { title: "This website", body: "The words, photos and design are mine. Feel free to share the link." },
        { title: "Shield Up", body: "Download it for your own use. Please ask me before you republish or sell any part of it." },
        { title: "Other companies", body: "Their names, logos and images belong to them." },
        { title: "Advice", body: "Nothing here is legal, financial or investment advice." },
        { title: "Questions", body: site.email },
      ]}
    />
  );
}
