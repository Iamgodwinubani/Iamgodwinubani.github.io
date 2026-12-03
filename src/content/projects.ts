/**
 * Selected work.
 * `kind` marks a product Godwin founded versus work for a client or brand.
 * Images live in /public/images/projects.
 */

export type Project = {
  slug: string;
  index: string;
  name: string;
  kind: "Founder" | "Client";
  category: string;
  /** One-line positioning used on cards */
  summary: string;
  /** Longer description used on the project page */
  overview: string[];
  focus: { title: string; body: string }[];
  tags: string[];
  role: string;
  /** CSS colour for the project identity */
  color: string;
  /** Project image in /public, with its pixel size, or null for a placeholder */
  screenshot: { src: string; width: number; height: number } | null;
  /** Live website, or null */
  link: string | null;
};

const SHOT = { width: 1248, height: 815 };

export const projects: Project[] = [
  {
    slug: "vetted",
    index: "01",
    name: "Vetted",
    kind: "Founder",
    category: "Trust & Verification Platform",
    summary:
      "The trust layer for buying and selling with strangers online. Know who you're paying before you pay.",
    overview: [
      "Vetted is the trust layer for buying and selling with strangers online. It brings verified details, vouches that only real customers can leave, and reports a person has checked into one place anyone can look up in seconds.",
      "Search a number, @handle, website or account and see what can be proven about who is on the other side. Sellers can get their own Vetted ID, so buyers can check them before they pay.",
    ],
    focus: [
      {
        title: "Instant checks",
        body: "Look up a number, handle, website or account and see what is known about it in seconds.",
      },
      {
        title: "Vetted IDs",
        body: "A public profile that shows proven details, such as ownership of a website, in one place.",
      },
      {
        title: "Real customer vouches",
        body: "Vouches and ratings that only genuine customers can leave, so reputation means something.",
      },
      {
        title: "Published reports",
        body: "Reports that have been checked, so people can see warning signs before they pay.",
      },
    ],
    tags: ["Digital Trust", "Verification", "Fraud Prevention", "Marketplace Safety"],
    role: "Founder, product and engineering",
    color: "#c8f25e",
    screenshot: { src: "/images/projects/vetted.webp", ...SHOT },
    link: "https://vetted.page/",
  },
  {
    slug: "de-jeo",
    index: "02",
    name: "De Jeo",
    kind: "Client",
    category: "Hospital & Scientific Supply",
    summary:
      "An online storefront for certified hospital and laboratory equipment, priced in Naira and delivered nationwide.",
    overview: [
      "De Jeo Hospital & Scientific Supply provides certified hospital and laboratory equipment in Nigeria, priced in Naira, delivered and installed nationwide.",
      "The website brings their catalogue online: facilities can search equipment, browse by category, build a cart, request a quote and track an order, all in one place.",
    ],
    focus: [
      {
        title: "Searchable catalogue",
        body: "Find ultrasound machines, monitors, centrifuges and more by search or by category.",
      },
      {
        title: "Quotes and cart",
        body: "Facilities can collect equipment in a cart and request a quote directly.",
      },
      {
        title: "Order tracking",
        body: "Customers can follow an order from purchase through delivery and installation.",
      },
      {
        title: "Built for buyers",
        body: "Clear pricing in Naira, language options and a layout made for procurement teams.",
      },
    ],
    tags: ["E-commerce", "Healthcare", "Catalogue", "Order Tracking"],
    role: "Client project",
    color: "#4f8df5",
    screenshot: { src: "/images/projects/de-jeo.webp", ...SHOT },
    link: "https://www.dejeosupplies.com/",
  },
  {
    slug: "enz-international",
    index: "03",
    name: "ENZ International",
    kind: "Client",
    category: "China Sourcing & Inspection",
    summary:
      "Helping ambitious businesses buy from China with clarity, with every order inspected before it ships.",
    overview: [
      "ENZ International helps businesses source machinery and production lines from China: finding the right supplier, checking quality before shipment, and giving clients one accountable lead from first brief to final delivery.",
      "The website presents that service clearly, with equipment search across machines and production lines, real supplier visits, and a direct way to book a call.",
    ],
    focus: [
      {
        title: "Supplier sourcing",
        body: "Matching each client with the right manufacturer for the machinery they need.",
      },
      {
        title: "Pre-shipment inspection",
        body: "Quality checked in China before anything leaves the factory.",
      },
      {
        title: "Equipment search",
        body: "Browse machines and production lines, from rice mills to bricks and packaging.",
      },
      {
        title: "One accountable lead",
        body: "A single point of contact from the first brief to final delivery.",
      },
    ],
    tags: ["Sourcing", "Manufacturing", "Inspection", "B2B"],
    role: "Client project",
    color: "#d8a531",
    screenshot: { src: "/images/projects/enz-international.webp", ...SHOT },
    link: "https://www.enzinternational.co/",
  },
  {
    slug: "flamix-china",
    index: "04",
    name: "Flamix China",
    kind: "Client",
    category: "Sourcing, Logistics & Education",
    summary:
      "A gateway connecting Tanzania with China's manufacturing and academic opportunities.",
    overview: [
      "Flamix China Company Limited connects Tanzanian entrepreneurs and students with China, through product sourcing, reliable logistics and scholarship opportunities.",
      "The website brings these services together, with a product catalogue, a clear explanation of the process, logistics and education sections, quote requests over WhatsApp, and language and dark-mode options.",
    ],
    focus: [
      {
        title: "Sourcing",
        body: "Helping entrepreneurs find and buy products from Chinese manufacturers.",
      },
      {
        title: "Logistics",
        body: "Moving goods from China to Tanzania reliably.",
      },
      {
        title: "Scholarships",
        body: "Guiding students towards academic opportunities in China.",
      },
      {
        title: "Easy to reach",
        body: "Quote requests over WhatsApp, consultations, and multiple languages.",
      },
    ],
    tags: ["Sourcing", "Logistics", "Education", "Tanzania–China"],
    role: "Client project",
    color: "#f07a2a",
    screenshot: { src: "/images/projects/flamix-china.webp", ...SHOT },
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
