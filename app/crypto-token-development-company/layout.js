
import Script from "next/script";

export const metadata = {
  title: "Top Crypto Token Development Company in USA",
  description:
    "Looking for a reliable token development company? LBM Solutions provides comprehensive crypto token development services to launch your project. ",
  openGraph: {
    title: "Top Crypto Token Development Company in USA",
    description:
      "Looking for a reliable token development company? LBM Solutions provides comprehensive crypto token development services to launch your project. ",
    images: [
      {
        url: "https://www.lbmsolution.com/cryptotokenImg/banner.png",
      },
    ],
  },
};

export default function Layout({ children }) {
  const schema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: "Crypto Token Development Company",
    image: "https://www.lbmsolution.com/cryptotokenImg/banner.png",
    description:
      "Looking for a reliable token development company? LBM Solutions provides comprehensive crypto token development services to launch your project.",
    brand: {
      "@type": "Brand",
      name: "LBM Solution",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      bestRating: "5",
      worstRating: "3",
      ratingCount: "790",
    },
  };

  return (
    <>
      {children}
      <Script
        id="ld-json-crypto-token"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify(schema)}
      </Script>
    </>
  );
}
