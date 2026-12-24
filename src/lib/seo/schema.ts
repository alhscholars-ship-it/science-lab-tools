import { absoluteUrl } from "./url";

export type FaqItem = {
  question: string;
  answer: string;
};

type WebApplicationSchemaInput = {
  name: string;
  description: string;
  path: string;
};

type BreadcrumbSchemaInput = {
  pageName: string;
  pagePath: string;
  parentName?: string;
  parentPath?: string;
  sectionName?: string;
  sectionPath?: string;
};

export function createWebApplicationSchema({
  name,
  description,
  path,
}: WebApplicationSchemaInput) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    description,
    url: absoluteUrl(path),
    applicationCategory: "EducationalApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };
}

export function createFaqSchema(
  items: readonly FaqItem[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function createBreadcrumbSchema({
  pageName,
  pagePath,
  parentName = "Calculators",
  parentPath = "/calculators",
  sectionName,
  sectionPath,
}: BreadcrumbSchemaInput) {
  const itemListElement = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: absoluteUrl("/"),
    },
    {
      "@type": "ListItem",
      position: 2,
      name: parentName,
      item: absoluteUrl(parentPath),
    },
  ];

  if (sectionName && sectionPath) {
    itemListElement.push({
      "@type": "ListItem",
      position: 3,
      name: sectionName,
      item: absoluteUrl(sectionPath),
    });
  }

  itemListElement.push({
    "@type": "ListItem",
    position: itemListElement.length + 1,
    name: pageName,
    item: absoluteUrl(pagePath),
  });

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement,
  };
}


type CollectionPageSchemaInput = {
  name: string;
  description: string;
  path: string;
  items: readonly {
    name: string;
    href: string;
  }[];
};

export function createCollectionPageSchema({
  name,
  description,
  path,
  items,
}: CollectionPageSchemaInput) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    url: absoluteUrl(path),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(item.href),
        name: item.name,
      })),
    },
  };
}


type FormulaSchemaInput = {
  name: string;
  description: string;
  equation: string;
  path: string;
};

export function createFormulaSchema({
  name,
  description,
  equation,
  path,
}: FormulaSchemaInput) {
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    name: `${name} Formula`,
    description,
    termCode: equation,
    url: absoluteUrl(path),
    inDefinedTermSet: {
      "@type": "DefinedTermSet",
      name: "Science Formula Library",
      url: absoluteUrl("/formulas"),
    },
  };
}

type ArticleSchemaInput = {
  headline: string;
  description: string;
  path: string;
};

export function createArticleSchema({
  headline,
  description,
  path,
}: ArticleSchemaInput) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    url: absoluteUrl(path),
    datePublished: "2026-12-01",
    dateModified: "2026-12-24",
    author: {
      "@type": "Organization",
      name: "ScienceCalcHub Editorial Team",
      url: absoluteUrl("/about"),
    },
    publisher: {
      "@type": "Organization",
      name: "ScienceCalcHub",
      url: absoluteUrl("/"),
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(path),
    },
  };
}

export function serializeJsonLd(
  schema: unknown,
): string {
  return JSON.stringify(schema).replace(
    /</g,
    "\\u003c",
  );
}
