export type Relationship = { "@id": string };

const IN_LANGUAGE = "es";

export const ref = (id: string): Relationship => ({ "@id": id });

export const refs = (ids: string[]): Relationship[] => ids.map(ref);

export function createOrganization(opts: {
  id: string;
  name: string;
  url: string;
  description: string;
  logo: string;
  sameAs?: readonly string[];
  alternateName?: readonly string[];
  address?: {
    streetAddress: string;
    addressLocality: string;
    addressCountry: string;
  };
  areaServed?: readonly string[];
  knowsAbout?: string[];
  founderId?: string;
  employeeIds?: string[];
  mainEntityOfPage?: string;
}) {
  const org: Record<string, unknown> = {
    "@type": "Organization",
    "@id": opts.id,
    name: opts.name,
    url: opts.url,
    description: opts.description,
    logo: {
      "@type": "ImageObject",
      "@id": `${opts.id}-logo`,
      url: opts.logo,
      contentUrl: opts.logo,
    },
    image: ref(`${opts.id}-logo`),
  };
  if (opts.alternateName?.length) org.alternateName = [...opts.alternateName];
  if (opts.sameAs?.length) org.sameAs = [...opts.sameAs];
  if (opts.address) {
    org.address = {
      "@type": "PostalAddress",
      streetAddress: opts.address.streetAddress,
      addressLocality: opts.address.addressLocality,
      addressCountry: opts.address.addressCountry,
    };
  }
  if (opts.areaServed?.length) {
    org.areaServed = opts.areaServed.map((code) => ({
      "@type": "Country",
      identifier: code,
    }));
  }
  if (opts.knowsAbout?.length) org.knowsAbout = opts.knowsAbout;
  if (opts.founderId) org.founder = ref(opts.founderId);
  if (opts.employeeIds?.length) org.employee = opts.employeeIds.map(ref);
  if (opts.mainEntityOfPage) org.mainEntityOfPage = ref(opts.mainEntityOfPage);
  return org;
}

export function createWebSite(opts: {
  id: string;
  url: string;
  name: string;
  description?: string;
  publisherId: string;
  inLanguage?: string;
}) {
  const site: Record<string, unknown> = {
    "@type": "WebSite",
    "@id": opts.id,
    url: opts.url,
    name: opts.name,
    publisher: ref(opts.publisherId),
    inLanguage: IN_LANGUAGE,
  };
  if (opts.description) site.description = opts.description;
  return site;
}

export function createBreadcrumb(
  items: { name: string; url: string }[],
  id: string
) {
  return {
    "@type": "BreadcrumbList",
    "@id": id,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function createWebPage(opts: {
  id: string;
  url: string;
  name: string;
  description: string;
  inLanguage?: string;
  isPartOf: string;
  about?: string;
  breadcrumb?: string;
  datePublished?: string;
  dateModified?: string;
}) {
  const page: Record<string, unknown> = {
    "@type": "WebPage",
    "@id": opts.id,
    url: opts.url,
    name: opts.name,
    description: opts.description,
    inLanguage: IN_LANGUAGE,
    isPartOf: ref(opts.isPartOf),
  };
  if (opts.about) page.about = ref(opts.about);
  if (opts.breadcrumb) page.breadcrumb = ref(opts.breadcrumb);
  if (opts.datePublished) page.datePublished = opts.datePublished;
  if (opts.dateModified) page.dateModified = opts.dateModified;
  return page;
}

export function createCollectionPage(opts: {
  id: string;
  url: string;
  name: string;
  description: string;
  isPartOf: string;
  breadcrumb?: string;
  mainEntity?: string;
}) {
  const page: Record<string, unknown> = {
    "@type": "CollectionPage",
    "@id": opts.id,
    url: opts.url,
    name: opts.name,
    description: opts.description,
    inLanguage: IN_LANGUAGE,
    isPartOf: ref(opts.isPartOf),
  };
  if (opts.breadcrumb) page.breadcrumb = ref(opts.breadcrumb);
  if (opts.mainEntity) page.mainEntity = ref(opts.mainEntity);
  return page;
}

export function createService(opts: {
  id: string;
  name: string;
  description: string;
  url: string;
  brandId: string;
  providerId: string;
  knowsAbout?: string[];
  about?: string[];
  mentions?: string[];
  audience?: string[];
  serviceType?: string | null;
  areaServed?: readonly string[];
  offers?: Record<string, unknown>;
}) {
  const service: Record<string, unknown> = {
    "@type": "Service",
    "@id": opts.id,
    name: opts.name,
    description: opts.description,
    url: opts.url,
    brand: ref(opts.brandId),
    provider: ref(opts.providerId),
    mainEntityOfPage: ref(opts.id),
  };
  if (opts.serviceType) service.serviceType = opts.serviceType;
  if (opts.areaServed && opts.areaServed.length > 0) {
    service.areaServed = opts.areaServed.map((code) => ({
      "@type": "Country",
      identifier: code,
    }));
  }
  if (opts.offers) service.offers = opts.offers;
  if (opts.knowsAbout) service.knowsAbout = opts.knowsAbout.map(ref);
  if (opts.about) service.about = opts.about.map(ref);
  if (opts.mentions) service.mentions = opts.mentions.map(ref);
  if (opts.audience) service.audience = opts.audience.map(ref);
  return service;
}

export function createItemList(opts: {
  id: string;
  name: string;
  description?: string;
  url?: string;
  items: { name: string; url?: string; description?: string }[];
  numberOfItems?: number;
}) {
  const list: Record<string, unknown> = {
    "@type": "ItemList",
    "@id": opts.id,
    name: opts.name,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: opts.numberOfItems ?? opts.items.length,
    itemListElement: opts.items.map((item, i) => {
      const element: Record<string, unknown> = {
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
      };
      if (item.url) element.url = item.url;
      if (item.description) element.description = item.description;
      return element;
    }),
  };
  if (opts.description) list.description = opts.description;
  if (opts.url) list.url = opts.url;
  return list;
}

export function createFaqPage(opts: {
  id: string;
  url?: string;
  items: { question: string; answer: string }[];
  isPartOf?: string;
  inLanguage?: string;
}) {
  const faq: Record<string, unknown> = {
    "@type": "FAQPage",
    "@id": opts.id,
    mainEntity: opts.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
  if (opts.url) faq.url = opts.url;
  if (opts.isPartOf) faq.isPartOf = ref(opts.isPartOf);
  if (opts.inLanguage) faq.inLanguage = IN_LANGUAGE;
  return faq;
}

export function createOffer(opts: {
  price: number;
  priceCurrency: "UYU" | "USD";
  url: string;
  sellerId: string;
}) {
  return {
    "@type": "Offer",
    price: String(opts.price),
    priceCurrency: opts.priceCurrency,
    url: opts.url,
    availability: "https://schema.org/InStock",
    seller: ref(opts.sellerId),
  };
}

export function createProduct(opts: {
  id: string;
  name: string;
  description: string;
  url: string;
  image?: string;
  brandId: string;
  category: string;
  offers?: Record<string, unknown>;
}) {
  const product: Record<string, unknown> = {
    "@type": "Product",
    "@id": opts.id,
    name: opts.name,
    description: opts.description,
    url: opts.url,
    brand: ref(opts.brandId),
    category: opts.category,
  };
  if (opts.image) product.image = opts.image;
  if (opts.offers) product.offers = opts.offers;
  return product;
}
