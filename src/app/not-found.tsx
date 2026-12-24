import { SiteShell } from "@/components/layout/SiteShell";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <SiteShell>
    <section className="container-page flex min-h-[70vh] flex-col justify-center pt-[var(--nav-h)]">
      <h1 className="heading-3 text-fg md:heading-2">
        Page not found
      </h1>
      <p className="title-2 mt-4 max-w-md text-muted">This page doesn&apos;t exist, or it has moved.</p>
      <div className="mt-6">
        <ButtonLink href="/">
          Go to the homepage
        </ButtonLink>
      </div>
    </section>
    </SiteShell>
  );
}
