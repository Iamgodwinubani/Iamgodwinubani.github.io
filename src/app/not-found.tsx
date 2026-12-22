import { ArrowLeft } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <SiteShell>
    <section className="container-page flex min-h-[70vh] flex-col justify-center pt-[var(--nav-h)]">
      <h1 className="text-[clamp(2.5rem,7vw,5rem)] font-semibold leading-none tracking-[-0.05em] text-fg">
        Page not found
      </h1>
      <p className="mt-6 max-w-md text-lg text-muted">This page doesn&apos;t exist, or it has moved.</p>
      <div className="mt-10">
        <ButtonLink href="/" variant="secondary" icon={<ArrowLeft size={16} strokeWidth={1.75} aria-hidden />}>
          Go to the homepage
        </ButtonLink>
      </div>
    </section>
    </SiteShell>
  );
}
