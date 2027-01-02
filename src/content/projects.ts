/**
 * Selected work.
 * `kind` marks a company Godwin founded, versus a company he worked with.
 * Images live in /public/images/projects.
 */

export type ProjectKind = "Founder & CEO" | "Founder" | "Cofounder" | "Collaboration";

export type Project = {
  slug: string;
  name: string;
  kind: ProjectKind;
  category: string;
  /** One-line positioning used on cards */
  summary: string;
  /** Longer description used on the project page */
  overview: string[];
  focus: { title: string; body: string }[];
  tags: string[];
  /** Project colour. Used for text, so keep it dark enough to read on white. */
  color: string;
  /** Project image in /public, with its pixel size, or null for a placeholder */
  screenshot: { src: string; width: number; height: number } | null;
  /** Live website, or null */
  link: string | null;
};

/** How each kind of project is described on its own page. */
export const kindLabel: Record<ProjectKind, string> = {
  "Founder & CEO": "Founder and CEO",
  Founder: "I founded this",
  Cofounder: "I cofounded this",
  Collaboration: "A company I worked with",
};

/** A company Godwin founded or cofounded (not a collaboration). */
export const isOwnCompany = (p: Project) => p.kind !== "Collaboration";

const SHOT = { width: 1248, height: 815 };

export const projects: Project[] = [
  {
    slug: "sunbell",
    name: "Sunbell",
    kind: "Founder & CEO",
    category: "AI Receptionist",
    summary: "An AI receptionist that answers every call, day and night, and books appointments while the caller is on the line.",
    overview: [
      "When a business misses a call, the caller can simply ring the next one on the list. Sunbell picks up instead. It learns the business from its website, answers questions, books straight into the calendar and hands over to a person when one is needed.",
      "It gives the same answers on the phone, on the website and in WhatsApp, and every call leaves a transcript, a summary and a list of things to do.",
    ],
    focus: [
      {
        title: "Answers every call",
        body: "Day and night, in 27 languages.",
      },
      {
        title: "Books while they talk",
        body: "Appointments go straight into Google Calendar or Cal.com.",
      },
      {
        title: "Learns from your website",
        body: "If something is missing, it says so and takes a message.",
      },
      {
        title: "Hands over with context",
        body: "Your team hears who is calling and why before they accept.",
      },
    ],
    tags: ["Artificial intelligence", "Voice", "Customer service", "Appointments"],
    color: "#4f46e5",
    screenshot: { src: "/images/projects/sunbell.webp", width: 1600, height: 892 },
    link: "https://sunbell.app/",
  },
  {
    slug: "de-jeo",
    name: "De Jeo",
    kind: "Collaboration",
    category: "Hospital & Scientific Supply",
    summary: "An online store for certified hospital and lab equipment, priced in Naira and delivered across Nigeria.",
    overview: [
      "De Jeo supplies certified hospital and laboratory equipment across Nigeria, delivered and installed. Their customers are hospitals and labs that need to buy with confidence, not browse for fun.",
      "So the website is built for buyers. Facilities can search the catalogue, browse by category, build a cart, request a quote and track an order, all in one place and priced in Naira.",
    ],
    focus: [
      {
        title: "Searchable catalogue",
        body: "Ultrasound machines, monitors, centrifuges and more, by search or by category.",
      },
      {
        title: "Quotes and cart",
        body: "Facilities collect what they need and ask for a quote directly.",
      },
      {
        title: "Order tracking",
        body: "Customers follow an order from purchase to delivery and installation.",
      },
      {
        title: "Made for procurement",
        body: "Clear Naira pricing, language options and a layout procurement teams can move through fast.",
      },
    ],
    tags: ["Online store", "Healthcare", "Catalogue", "Order Tracking"],
    color: "#2563d9",
    screenshot: { src: "/images/projects/de-jeo.webp", ...SHOT },
    link: "https://www.dejeosupplies.com/",
  },
  {
    slug: "vetted",
    name: "Vetted",
    kind: "Founder",
    category: "Trust & Verification Platform",
    summary: "Know who you're paying before you pay. The trust layer for buying and selling with strangers online.",
    overview: [
      "I've been targeted by online scams more than once: the fake brand deal, the job that wanted a fee first. Every time, the question was the same. Who is actually on the other side of this chat?",
      "Vetted answers that. Search a number, @handle, website or account and see what can be proven about it: verified details, vouches only real customers can leave, and reports that have been checked. Honest sellers get a Vetted ID, so buyers can check them in seconds.",
    ],
    focus: [
      {
        title: "Check anyone in seconds",
        body: "Look up a number, handle, website or account before money moves.",
      },
      {
        title: "Vetted IDs",
        body: "One public profile that shows what a seller can prove, like owning their website.",
      },
      {
        title: "Vouches that mean something",
        body: "Only genuine customers can leave them, so reputation can't be faked.",
      },
      {
        title: "Checked reports",
        body: "Warning signs people can see before they pay, not after.",
      },
    ],
    tags: ["Digital Trust", "Verification", "Fraud Prevention", "Marketplace Safety"],
    color: "#4d7a00",
    screenshot: { src: "/images/projects/vetted.webp", ...SHOT },
    link: "https://vetted.page/",
  },
  {
    slug: "chicktrybe",
    name: "ChickTrybe",
    kind: "Cofounder",
    category: "Poultry Farming Platform",
    summary: "Buy newly hatched chicks and own them while a farm in Abia State raises them for you. Follow their growth online.",
    overview: [
      "Plenty of people would love to own poultry, but they don't have the land, the time or the farming experience. With ChickTrybe, you buy the chicks and our farm in Umuahia raises them for 56 days.",
      "You can follow your birds the whole way: their weight, health checks and vaccinations are all on your own flock page. When they're grown, you decide what happens to them.",
    ],
    focus: [
      {
        title: "Start small",
        body: "You can begin with a single chick. The full cost is shown before you pay.",
      },
      {
        title: "Watch them grow",
        body: "Weekly weights and health records are posted to your flock page.",
      },
      {
        title: "Looked after by vets",
        body: "Every house is inspected weekly, and vaccinations follow a set schedule.",
      },
      {
        title: "You choose at harvest",
        body: "Sell the birds back, put the money into a new batch, or collect them from the farm.",
      },
    ],
    tags: ["Agriculture", "Poultry", "Nigeria", "Web platform"],
    color: "#2f6b2f",
    screenshot: { src: "/images/projects/chicktrybe.webp", width: 1600, height: 900 },
    link: "https://chicktrybe.com/",
  },
  {
    slug: "gwarmaya",
    name: "Gwarmaya",
    kind: "Collaboration",
    category: "Commodity Sourcing & Freight",
    summary: "Commodities, machinery and hardware for businesses, with freight and customs arranged through one contact.",
    overview: [
      "Buying across borders usually means a different company for each job: finding the supplier, checking them, booking freight, clearing customs and storing what arrives. Gwarmaya, trading since 2012, puts all of it with one person, its founder.",
      "The website makes that simple to see. The goods are stacked like shipping containers, each one opens a quote request, and the finished request goes straight to WhatsApp.",
    ],
    focus: [
      {
        title: "Goods on show",
        body: "Sesame, ginger, machinery, base oils and more, each with its own quote button.",
      },
      {
        title: "Quotes over WhatsApp",
        body: "The form writes out the request, so buyers only have to press send.",
      },
      {
        title: "Freight and customs",
        body: "Shipping, customs and warehousing are arranged together.",
      },
      {
        title: "A direct line",
        body: "Buyers agree terms with the founder, with no sales desk in between.",
      },
    ],
    tags: ["Commodities", "Freight", "Trade", "Africa"],
    color: "#0f6647",
    screenshot: { src: "/images/projects/gwarmaya.webp", width: 1600, height: 864 },
    link: "https://gwarmaya.com/",
  },
  {
    slug: "enz-international",
    name: "ENZ International",
    kind: "Collaboration",
    category: "China Sourcing & Inspection",
    summary: "Goods from China, checked before they ship. ENZ finds the factory and handles freight to your port.",
    overview: [
      "Buying machinery from China is risky when you can't see the factory. ENZ International takes that risk away: they find the factory, check the goods before they ship, handle freight to the port, and give each client one accountable person from first brief to final delivery.",
      "The website had to earn that trust from a distance. It says what they do in one line, shows the equipment by industry, and makes it easy to get a quote or ask on WhatsApp.",
    ],
    focus: [
      {
        title: "Supplier sourcing",
        body: "Matching each client with the right manufacturer for the machine they need.",
      },
      {
        title: "Inspection before shipping",
        body: "Quality is checked in China before anything leaves the factory.",
      },
      {
        title: "Equipment search",
        body: "Machines and production lines, from rice mills to bricks and packaging.",
      },
      {
        title: "One person accountable",
        body: "A single point of contact from the first brief to delivery.",
      },
    ],
    tags: ["Sourcing", "Manufacturing", "Inspection", "B2B"],
    color: "#8f6400",
    screenshot: { src: "/images/projects/enz-international.webp", width: 1600, height: 900 },
    link: "https://www.enzinternational.co/",
  },
  {
    slug: "flamix-china",
    name: "Flamix China",
    kind: "Collaboration",
    category: "Sourcing, Logistics & Education",
    summary: "A gateway between Tanzania and China, for products, shipping and scholarships.",
    overview: [
      "Flamix China connects Tanzanian entrepreneurs and students with China: sourcing products from manufacturers, shipping them home reliably, and guiding students towards scholarships.",
      "Three services, one website. It brings them together with a product catalogue, a clear explanation of how the process works, quote requests over WhatsApp, a choice of languages and a dark mode.",
    ],
    focus: [
      {
        title: "Sourcing",
        body: "Helping entrepreneurs find and buy from Chinese manufacturers.",
      },
      {
        title: "Logistics",
        body: "Getting goods from China to Tanzania reliably.",
      },
      {
        title: "Scholarships",
        body: "Guiding students towards study opportunities in China.",
      },
      {
        title: "Easy to reach",
        body: "Quotes over WhatsApp, consultations and more than one language.",
      },
    ],
    tags: ["Sourcing", "Logistics", "Education", "Tanzania and China"],
    color: "#b84a08",
    screenshot: { src: "/images/projects/flamix-china.webp", width: 1600, height: 900 },
    link: "https://flamixchina.com/",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return {
    prev: projects[(i - 1 + projects.length) % projects.length],
    next: projects[(i + 1) % projects.length],
  };
}
