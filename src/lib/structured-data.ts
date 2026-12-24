import { book } from "@/content/book";
import { faq } from "@/content/faq";
import { isOwnCompany, projects, type Project } from "@/content/projects";
import { site, socials } from "@/content/site";

/**
 * schema.org structured data (JSON-LD) for search engines.
 * Stable @id values let the separate blocks on a page reference each other.
 */
export const ids = {
  person: `${site.url}/#person`,
  website: `${site.url}/#website`,
  book: `${site.url}/#book`,
};

const abs = (path: string) => new URL(path, site.url).toString();

const companies = projects.filter(isOwnCompany);

export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": ids.person,
        name: site.fullName,
        alternateName: site.name,
        url: site.url,
        image: abs(site.portrait ?? "/opengraph-image.png"),
        email: `mailto:${site.email}`,
        sameAs: socials.map((s) => s.href),
        jobTitle: "Technopreneur, Software Engineer & Business Leader",
        description: site.description,
        address: { "@type": "PostalAddress", addressLocality: "Shenzhen", addressCountry: "CN" },
        knowsAbout: [
          "Software engineering",
          "Artificial intelligence",
          "Cybersecurity",
          "Digital infrastructure",
          "Renewable energy",
          "Financial technology",
          "Cross-border commerce",
          "Entrepreneurship",
        ],
        // Person has no "founder" property in schema.org; companies are linked via worksFor.
        worksFor: companies.map((p) => ({
          "@type": "Organization",
          name: p.name,
          ...(p.link ? { url: p.link } : {}),
          description: p.summary,
        })),
      },
      {
        "@type": "WebSite",
        "@id": ids.website,
        url: site.url,
        name: site.name,
        description: site.description,
        inLanguage: "en",
        publisher: { "@id": ids.person },
      },
    ],
  };
}

export function bookSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Book",
    "@id": ids.book,
    name: book.title,
    alternativeHeadline: book.subtitle,
    description: book.description,
    url: ids.book,
    image: abs(book.cover.src),
    author: { "@id": ids.person, "@type": "Person", name: site.name },
    publisher: { "@id": ids.person },
    datePublished: String(book.year),
    bookEdition: book.edition,
    bookFormat: "https://schema.org/EBook",
    numberOfPages: book.pages,
    inLanguage: "en",
    isAccessibleForFree: true,
    genre: ["Cybersecurity", "Online safety", "Self-help"],
    audience: { "@type": "PeopleAudience", audienceType: "Gen Z, young creators and entrepreneurs" },
    associatedMedia: {
      "@type": "MediaObject",
      contentUrl: abs(book.pdf),
      encodingFormat: "application/pdf",
    },
  };
}

export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function projectSchema(project: Project) {
  const pageUrl = abs(`/work/${project.slug}/`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${pageUrl}#work`,
        name: project.name,
        headline: `${project.name}: ${project.category}`,
        description: project.summary,
        url: pageUrl,
        keywords: project.tags.join(", "),
        creator: { "@id": ids.person },
        ...(project.screenshot ? { image: abs(project.screenshot.src) } : {}),
        ...(project.link ? { sameAs: project.link } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Work", item: abs("/#work") },
          { "@type": "ListItem", position: 3, name: project.name, item: pageUrl },
        ],
      },
    ],
  };
}
