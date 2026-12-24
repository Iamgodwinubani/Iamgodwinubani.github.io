import Link from "next/link";
import { navLinks, site } from "@/content/site";
import { BackToTop } from "./BackToTop";

const links = [
  ...navLinks.slice(1).map(({ label, href }) => ({ label, href })),
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export function Footer() {
  return (
    <footer className="container-page flex flex-col gap-4 py-10 md:flex-row md:items-center md:justify-between">
      <p className="body-6 text-muted">© 2026 {site.name}</p>
      <nav aria-label="Footer">
        <ul className="flex flex-wrap gap-x-6">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="title-4 inline-block py-2 text-muted transition-colors hover:text-fg">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <BackToTop />
    </footer>
  );
}
