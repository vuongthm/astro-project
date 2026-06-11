export function articleSchema(props: {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  author: string;
  image?: string;
  isTech?: boolean;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': props.isTech ? 'TechArticle' : 'Article',
    headline: props.title,
    description: props.description,
    url: props.url,
    datePublished: props.datePublished,
    author: {
      '@type': 'Person',
      name: props.author,
    },
    ...(props.image && {
      image: props.image
    })
  };
}

export function breadcrumbSchema(items: { name: string; url?: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      ...(item.url && { item: item.url }),
    })),
  };
}