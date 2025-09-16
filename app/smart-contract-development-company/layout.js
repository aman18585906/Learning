
import Script from "next/script";

export const metadata = {
  title: "Secure & Reliable Smart Contract Development Company ",
  description:
    "LBM Solutions - Your trusted smart contract development company providing custom smart contract services across multiple blockchain platforms.",
  openGraph: {
    title: "Secure & Reliable Smart Contract Development Company ",
    description:
      "LBM Solutions - Your trusted smart contract development company providing custom smart contract services across multiple blockchain platforms.",
    images: [
      {
        url: "https://www.lbmsolution.com/smartcontract_page/banner.png",
      },
    ],
  },
};

export default function Layout({ children }) {
  const schema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: "Smart Contract Development Company",
    image: "https://www.lbmsolution.com/smartcontract_page/banner.png",
    description:
      "LBM Solutions - Your trusted smart contract development company providing custom smart contract services across multiple blockchain platforms.",
    brand: {
      "@type": "Brand",
      name: "LBM Solution",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.6",
      bestRating: "5",
      worstRating: "4",
      ratingCount: "450",
    },
  };

  return (
    <>
      {children}
      <Script
        id="ld-json-smart-contract"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify(schema)}
      </Script>
    </>
  );
}
