import type { Metadata } from "next";
import { TextPage } from "@/components/layout/TextPage";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How this website treats your data.",
  alternates: { canonical: "/privacy/" },
};

export default function PrivacyPage() {
  return (
    <TextPage
      title="Privacy"
      updated="26 December 2026"
      sections={[
        { title: "Your data", body: "I don't use accounts, forms, tracking or cookies on this website." },
        {
          title: "Visits",
          body: "As with any website, the hosting service may log basic technical details, such as your IP address, to keep it secure.",
        },
        { title: "Emails", body: "If you email me, I only use your address to reply." },
        { title: "Questions", body: site.email },
      ]}
    />
  );
}
