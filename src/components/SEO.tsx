import { Helmet } from "react-helmet-async";

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  keywords?: string;
  type?: string;
  image?: string;
  schema?: string | string[];
}

export const SEO = ({
  title,
  description,
  canonical,
  keywords,
  type = "website",
  image = "https://www.prepxinfotech.com/logo-icon.png",
  schema,
}: SEOProps) => {
  const resolvedCanonical =
    canonical ||
    (typeof window !== "undefined"
      ? `${window.location.origin}${window.location.pathname}`
      : undefined);

  const schemaItems = Array.isArray(schema) ? schema : schema ? [schema] : [];

  return (
    <Helmet>
      <html lang="en" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="author" content="PREPX INFOTECH PRIVATE LIMITED" />
      <meta name="theme-color" content="#08090D" />
      <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      {keywords && <meta name="keywords" content={keywords} />}
      {resolvedCanonical && <link rel="canonical" href={resolvedCanonical} />}

      <meta property="og:site_name" content="PREPX INFOTECH PRIVATE LIMITED" />
      <meta property="og:type" content={type} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:alt" content={title} />
      {resolvedCanonical && <meta property="og:url" content={resolvedCanonical} />}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={title} />

      {schemaItems.map((item, idx) => (
        <script key={idx} type="application/ld+json">
          {item}
        </script>
      ))}
    </Helmet>
  );
};
