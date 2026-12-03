/**
 * Godwin's book. The PDF lives in /public/books and the cover in /public/images.
 * Replace the PDF file (keeping the same name) to publish a new edition.
 */
export const book = {
  title: "Shield Up: Defending Your Digital World",
  shortTitle: "Shield Up",
  subtitle: "The complete Gen Z guide to online safety, digital identity, and thriving in a cyber world",
  year: 2025,
  pages: 72,
  edition: "First edition",
  language: "English",
  pdf: "/books/shield-up-defending-your-digital-world.pdf",
  downloadName: "Shield Up - Defending Your Digital World - Godwin Ubani.pdf",
  cover: { src: "/images/shield-up-cover.webp", width: 1000, height: 1500 },
  coverAlt: "Cover of Shield Up: Defending Your Digital World by Godwin Ubani, a blue shield with a keyhole",

  /** Short description used in search results and link previews. */
  description:
    "Shield Up, a free book by Godwin Ubani on staying safe online: scams, passwords, 2FA, digital identity, AI deepfakes and protecting your personal brand.",

  intro:
    "I lost my first social media account to a hacker because my password was little more than my first name and a few numbers. Later came the fake brand deals, the job offers that asked for a fee, the giveaways that were never real. Shield Up is everything those years taught me, written so you don't have to learn it the hard way.",
  body:
    "It is a practical manual, not a lecture. It explains how online attacks actually work, how to lock down your accounts in an afternoon, how to spot the scams aimed at young people chasing money and recognition, and how to protect yourself in an age of AI voice clones and deepfakes. It ends with checklists you can work through today.",

  chapters: [
    "Growing up in a digital storm",
    "The invisible war online",
    "The foundations of digital security",
    "The social media trap",
    "Money, scams, and digital hustles",
    "Protecting your digital identity",
    "The AI era: new threats, new shields",
    "Building your personal shield",
    "Your digital brand",
    "When attacks get personal",
    "Security for creators and entrepreneurs",
    "Thriving in the digital age",
  ],
} as const;
