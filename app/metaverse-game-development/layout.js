
import Script from "next/script";

export const metadata = {
  title: "Innovative Metaverse Game Development Company",
  description:
    "As a top metaverse game development company, we have 100+ certified metaverse developers who create custom Metaverse gaming platforms for you.",
  openGraph: {
    title: "Innovative Metaverse Game Development Company",
    description:
      "As a top metaverse game development company, we have 100+ certified metaverse developers who create custom Metaverse gaming platforms for you.",
    images: [
      {
        url: "https://www.lbmsolution.com/metagaming_page/banner.png",
      },
    ],
  },
};

export default function Layout({ children }) {
  const schema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: "Metaverse Game Development",
    image: "https://www.lbmsolution.com/metagaming_page/banner.png",
    description:
      "As a top metaverse game development company, we have 100+ certified metaverse developers who create custom Metaverse gaming platforms for you.",
    brand: {
      "@type": "Brand",
      name: "LBM Solution",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.7",
      bestRating: "5",
      worstRating: "4",
      ratingCount: "549",
    },
  };

  return (
    <>
      {children}
      <Script
        id="ld-json-metaverse-game"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify(schema)}
      </Script>
    </>
  );
}
