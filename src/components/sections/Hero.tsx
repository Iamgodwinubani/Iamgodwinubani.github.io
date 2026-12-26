import Image from "next/image";
import {
  FacebookLogoIcon,
  GithubLogoIcon,
  InstagramLogoIcon,
  LinkedinLogoIcon,
  TiktokLogoIcon,
  XLogoIcon,
} from "@phosphor-icons/react/dist/ssr";
import { site, socials } from "@/content/site";

const icons = {
  LinkedIn: LinkedinLogoIcon,
  X: XLogoIcon,
  Instagram: InstagramLogoIcon,
  TikTok: TiktokLogoIcon,
  Facebook: FacebookLogoIcon,
  GitHub: GithubLogoIcon,
};

/**
 * One photo, one name. The photo's background is the same grey as the section, so it has no edges.
 * The name inverts whatever is behind it: black on the backdrop, white on the jacket.
 */
export function Hero() {
  const { src, width, height } = site.portraitHero;

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate h-svh min-h-[520px] overflow-hidden bg-[#f6f6f6]"
    >
      <Image
        src={src}
        width={width}
        height={height}
        alt={site.portraitAlt}
        priority
        className="absolute bottom-0 left-1/2 h-[74%] w-auto max-w-none -translate-x-1/2 md:h-[96%]"
      />
      <h1
        id="hero-title"
        className="absolute inset-x-0 bottom-3 text-center text-[15vw] md:bottom-2 md:text-[min(12vw,17svh)] font-semibold leading-[0.8] tracking-[-0.055em] whitespace-nowrap text-white mix-blend-difference"
      >
        {site.name}
      </h1>
      {/* Lines up with the menu on the right */}
      <ul aria-label="Social profiles" className="absolute left-3 top-5 flex sm:left-4 sm:gap-1">
        {socials.map((s) => {
          const Icon = icons[s.label];
          return (
            <li key={s.href}>
              <a
                href={s.href}
                target="_blank"
                rel="me noopener noreferrer"
                aria-label={s.label}
                className="flex h-10 w-10 items-center justify-center rounded-lg text-fg transition-[color,transform] hover:text-accent active:scale-[0.98]"
              >
                <Icon size={24} aria-hidden />
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
