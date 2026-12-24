import type { Metadata } from "next";
import { TextPage } from "@/components/layout/TextPage";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What this website does and does not collect about you.",
  alternates: { canonical: "/privacy/" },
};

export default function PrivacyPage() {
  return (
    <TextPage
      title="Privacy"
      updated="25 December 2026"
      sections={[
        { title: "What I collect", body: "Nothing. This website has no accounts, no forms, no tracking and no cookies." },
        {
          title: "Hosting",
          body: "The website is hosted on GitHub Pages. Like most hosts, GitHub records technical details such as your IP address to keep its service secure. GitHub's own privacy statement covers that.",
        },
        {
          title: "If you email me",
          body: "I see your email address and whatever you write. I use it to reply to you. I don't sell it or add you to a mailing list.",
        },
        {
          title: "Links to other websites",
          body: "Links to my companies, the companies I've worked with and my social profiles open other websites. Each has its own privacy rules.",
        },
        { title: "Questions", body: `Email me at ${site.email}.` },
      ]}
    />
  );
}
