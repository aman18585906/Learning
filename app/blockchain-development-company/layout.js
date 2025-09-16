
import Script from "next/script";

export const metadata = {
  title: " Custom Blockchain Development Services | LBM Solution",
  description:
    "Top blockchain development company in USA, specializing in dApps, smart contracts, and DeFi. Contact us for custom blockchain development services.",
  openGraph: {
    title: "Blockchain Development Company & Consulting",
    description:
      "We are a USA-based top-tier blockchain development company. Our blockchain developers specialize in dApps, smart contracts, and DeFi applications.",
    images: [
      {
        url: "https://www.lbmsolution.com/blockchain_page/banner.png",
      },
    ],
  },
};

export default function Layout({ children }) {
  const schema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: "Blockchain Development Company",
    image: "https://www.lbmsolution.com/blockchain_page/banner.png",
    description:
      "We are a USA-based top-tier blockchain development company. Our blockchain developers specialize in dApps, smart contracts, and DeFi applications.",
    brand: { "@type": "Brand", name: "LBM Solution" },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      bestRating: "5",
      worstRating: "4",
      ratingCount: "960",
    },
  };

  return (
    <>
      {children}
      <Script
        id="ld-json"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify(schema)}
      </Script>
    </>
  );
}

