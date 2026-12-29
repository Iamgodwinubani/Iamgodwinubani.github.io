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
      updated="30 December 2026"
      sections={[
        { title: "Your data", body: "I don't use accounts, tracking or cookies on this website." },
        {
          title: "Visits",
          body: "As with any website, the hosting service may log basic technical details, such as your IP address, to keep it secure. It also counts visits and measures page speed, without cookies.",
        },
        {
          title: "Chat",
          body: "If you use the chat, Sunbell, my company, saves your messages so the assistant can answer and remember the conversation. Your browser keeps a random code for the same reason.",
        },
        { title: "Emails", body: "If you email me, I only use your address to reply." },
        { title: "Questions", body: site.email },
      ]}
    />
  );
}
