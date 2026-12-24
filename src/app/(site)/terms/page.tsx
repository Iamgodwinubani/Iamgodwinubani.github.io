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
      updated="25 December 2026"
      sections={[
        {
          title: "This website",
          body: "This is my personal website. You are welcome to read it and share links to it. The words, photos and design are mine unless stated otherwise.",
        },
        {
          title: "Shield Up",
          body: "You can read or download the book here for your own use. Its copyright page still applies. Please ask me before you republish or sell any part of it.",
        },
        {
          title: "Company names and images",
          body: "Company names, logos and website images belong to their owners. I show them to describe work I've been part of.",
        },
        {
          title: "Advice",
          body: "The website and the book share general information. They are not legal, financial or investment advice.",
        },
        { title: "Questions", body: `Email me at ${site.email}.` },
      ]}
    />
  );
}
