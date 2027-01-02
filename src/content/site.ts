/**
 * Central personal-brand content.
 * Edit the values in this file to update details across the whole website.
 */
export const site = {
  name: "Godwin Ubani",
  fullName: "Godwin Ubani Onyemuwa",
  roles: ["Technopreneur", "Software Engineer", "Business Leader"],
  title: "Godwin Ubani, technopreneur and software engineer",
  description:
    "Godwin Ubani is a technopreneur and software engineer building technology companies across software, AI, cybersecurity, clean energy and trade across borders.",
  url: "https://godwinubani.me",
  email: "hello@godwinubani.me",
  /** The Sunbell assistant shown as a chat button on every page. */
  assistantId: "6711ded6-db8b-45fd-836d-1e49eb6fcd6c",
  location: "Shenzhen, China",
  tagline: "Building things that move ideas forward.",

  /**
   * Portrait photograph.
   * To change it, put a 4:5 photo in /public/images and update the path below.
   */
  portrait: "/images/portrait-godwin.webp",
  portraitAlt: "Portrait of Godwin Ubani",
  /** Homepage photo with its background removed, so projects can pass behind him. */
  portraitCutout: { src: "/images/portrait-cutout.webp", width: 1488, height: 1204 },
  /** Second photograph, used in the About section. */
  portraitAbout: "/images/portrait-about.jpg",
  portraitAboutAlt: "Godwin Ubani testing hardware at a technology store",
} as const;

/**
 * Social profiles. Shown as icons at the top of the homepage and in the
 * profile search engines read. A new one also needs an icon in Hero.tsx.
 */
export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/godwinubani/" },
  { label: "X", href: "https://x.com/iamgodwinubani" },
  { label: "Instagram", href: "https://www.instagram.com/iamgodwinubani/" },
  { label: "TikTok", href: "https://www.tiktok.com/@iamgodwinubani" },
  { label: "Facebook", href: "https://www.facebook.com/iamgodwinubani" },
  { label: "GitHub", href: "https://github.com/Iamgodwinubani" },
] as const;

export const navLinks = [
  { label: "Work", href: "/#work", id: "work" },
  { label: "Book", href: "/#book", id: "book" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Contact", href: "/#contact", id: "contact" },
] as const;
