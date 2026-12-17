/**
 * Central personal-brand content.
 * Edit the values in this file to update details across the whole website.
 */
export const site = {
  name: "Godwin Ubani",
  fullName: "Godwin Ubani Onyemuwa",
  wordmark: "GODWIN UBANI",
  roles: ["Technopreneur", "Software Engineer", "Business Leader"],
  title: "Godwin Ubani — Technopreneur & Software Engineer",
  description:
    "Godwin Ubani is a technopreneur and software engineer building technology companies across software, AI, cybersecurity, clean energy and cross-border commerce.",
  url: "https://godwinubani.me",
  email: "iamgodwinubani@gmail.com",
  phone: "+86 180 7010 4441",
  phoneHref: "tel:+8618070104441",
  location: "Shenzhen, China",
  timezone: "Asia/Shanghai",
  availability: "Available for select opportunities",
  tagline: "Building things that move ideas forward.",

  /**
   * Portrait photograph.
   * To use your real photo: place it at /public/images/portrait.jpg
   * (portrait orientation, ideally 1200×1500 or larger) and set the value
   * below to "/images/portrait.jpg". Leave as null to show the placeholder.
   */
  portrait: "/images/portrait.jpg" as string | null,
  portraitAlt: "Portrait of Godwin Ubani",
  /** Second photograph, used in the About section. */
  portraitAbout: "/images/portrait-about.jpg" as string | null,
  portraitAboutAlt: "Godwin Ubani testing hardware at a technology store",
} as const;

/**
 * Social profiles. Add one line per profile; it appears in the contact
 * section, the footer, and the profile search engines read.
 */
export const socials: { label: string; href: string }[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/godwinubani/" },
  { label: "X", href: "https://x.com/iamgodwinubani" },
  { label: "Instagram", href: "https://www.instagram.com/iamgodwinubani/" },
  { label: "TikTok", href: "https://www.tiktok.com/@iamgodwinubani" },
  { label: "Facebook", href: "https://www.facebook.com/iamgodwinubani" },
  { label: "GitHub", href: "https://github.com/Iamgodwinubani" },
];

export const navLinks = [
  { label: "Home", href: "/#top", id: "top" },
  { label: "Work", href: "/#work", id: "work" },
  { label: "Book", href: "/#book", id: "book" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Contact", href: "/#contact", id: "contact" },
] as const;
