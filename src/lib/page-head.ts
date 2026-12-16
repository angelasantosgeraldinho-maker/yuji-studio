type PageHeadInput = {
  title: string;
  description: string;
  path: string;
  schema?: Record<string, unknown>;
};

export function pageHead({ title, description, path, schema }: PageHeadInput) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: path },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: path }],
    scripts: schema ? [{ type: "application/ld+json", children: JSON.stringify(schema) }] : [],
  };
}
