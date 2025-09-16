import Script from "next/script";

export const metadata = {
  title: "Professional Metaverse Development Company & Services",
  description:
    "LBM Solutions is a prominent metaverse development company, provides Blockchain-powered Metaverse development services at competitive prices.",
  openGraph: {
    title: "Professional Metaverse Development Company & Services",
    description:
      "LBM Solutions is a prominent metaverse development company, provides Blockchain-powered Metaverse development services at competitive prices.",
    images: [
      {
        url: "https://www.lbmsolution.com/metaverseImg/banner.png",
      },
    ],
  },
};

export default function Layout({ children }) {
  const schema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: "Metaverse Development Company",
    image: "https://www.lbmsolution.com/metaverseImg/banner.png",
    description:
      "LBM Solutions is a prominent metaverse development company, provides Blockchain-powered Metaverse development services at competitive prices.",
    brand: {
      "@type": "Brand",
      name: "LBM Solution",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      bestRating: "5",
      worstRating: "3",
      ratingCount: "850",
    },
  };

  return (
    <>
      {children}
      <Script
        id="ld-json-metaverse"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify(schema)}
      </Script>
    </>
  );
}
