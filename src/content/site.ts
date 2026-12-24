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
  email: "iamgodwinubani@gmail.com",
  location: "Shenzhen, China",
  tagline: "Building things that move ideas forward.",

  /**
   * Portrait photograph.
   * To change it, put a 4:5 photo in /public/images and update the path below.
   */
  portrait: "/images/portrait-godwin.webp",
  portraitAlt: "Portrait of Godwin Ubani",
  /** Second photograph, used in the About section. */
  portraitAbout: "/images/portrait-about.jpg",
  portraitAboutAlt: "Godwin Ubani testing hardware at a technology store",
} as const;

/** The one main button, worded the same everywhere. */
export const cta = "Tell me what you're building";

/**
 * Social profiles. Add one line per profile; it appears in the contact
 * section and the profile search engines read.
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
