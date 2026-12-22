import { isOwnCompany, projects } from "@/content/projects";
import { site, socials } from "@/content/site";

export const dynamic = "force-static";

/** Contact card behind the "Save my contact" button. Details come from site.ts. */
export function GET() {
  const [city, country] = site.location.split(", ");
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:Ubani;Godwin;;;",
    `FN:${site.name}`,
    "TITLE:Technopreneur and Software Engineer",
    `ORG:${projects.filter(isOwnCompany).map((p) => p.name).join("\\, ")}`,
    `EMAIL;TYPE=INTERNET:${site.email}`,
    `TEL;TYPE=CELL:${site.phoneHref.replace("tel:", "")}`,
    `ADR;TYPE=WORK:;;;${city};;;${country}`,
    `URL:${site.url}`,
    ...socials.map((s) => `X-SOCIALPROFILE;TYPE=${s.label.toLowerCase()}:${s.href}`),
    "END:VCARD",
  ];
  return new Response(lines.join("\r\n") + "\r\n", { headers: { "Content-Type": "text/vcard; charset=utf-8" } });
}
