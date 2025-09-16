import Script from "next/script";

export const metadata = {
  title: "Advanced Metaverse 3D Space Development Services",
  description:
    "LBM Solutions, top metaverse 3D space development company, focuses on creativity with our metaverse 3D space development services for businesses.",
  openGraph: {
    title: "Advanced Metaverse 3D Space Development Services",
    description:
      "LBM Solutions, top metaverse 3D space development company, focuses on creativity with our metaverse 3D space development services for businesses.",
    images: [
      {
        url: "https://www.lbmsolution.com/metaverse_3d/banner.png",
      },
    ],
  },
};

export default function Layout({ children }) {
  const schema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: "Metaverse 3D Space Development",
    image: "https://www.lbmsolution.com/metaverse_3d/banner.png",
    description:
      "LBM Solutions, top metaverse 3D space development company, focuses on creativity with our metaverse 3D space development services for businesses.",
    brand: {
      "@type": "Brand",
      name: "LBM Solution",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.5",
      bestRating: "5",
      worstRating: "4",
      ratingCount: "470",
    },
  };

  return (
    <>
      {children}
      <Script
        id="ld-json-metaverse-3d-space"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify(schema)}
      </Script>
    </>
  );
}
