import Link from "next/link";
import { navLinks, site } from "@/content/site";
import { BackToTop } from "./BackToTop";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <p className="text-[15px] text-muted">© 2026 {site.name}</p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6">
            {navLinks.slice(1).map((link) => (
              <li key={link.id}>
                <Link href={link.href} className="inline-block py-2.5 text-[15px] text-muted transition-colors hover:text-fg">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <BackToTop />
      </div>
    </footer>
  );
}
