import Script from "next/script";

export const metadata = {
  title: "Best Cryptocurrency Exchange Development Company",
  description:
    "LBM Solutions, a leading crypto exchange development company in USA, that offers cryptocurrency exchange software services with advanced security.",
  openGraph: {
    title: "Best Cryptocurrency Exchange Development Company",
    description:
      "LBM Solutions, a leading crypto exchange development company in USA, that offers cryptocurrency exchange software services with advanced security.",
    images: [
      {
        url: "https://www.lbmsolution.com/cryptoexchangeImg/banner.png",
      },
    ],
  },
};

export default function Layout({ children }) {
  const schema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: "Cryptocurrency Exchange Development Company",
    image: "https://www.lbmsolution.com/cryptoexchangeImg/banner.png",
    description:
      "LBM Solutions, a leading crypto exchange development company in USA, that offers cryptocurrency exchange software services with advanced security.",
    brand: {
      "@type": "Brand",
      name: "LBM Solution",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      bestRating: "5",
      worstRating: "4",
      ratingCount: "790",
    },
  };

  return (
    <>
      {children}
      <Script
        id="ld-json-cryptoexchange"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify(schema)}
      </Script>
    </>
  );
}
