import Script from "next/script";

export const metadata = {
  title: "Crypto Coin Development Company & Blockchain Experts",
  description:
    "As a leading crypto coin development company, LBM Solutions provides crypto services from coin creation to white paper consultation and ICO launches.",
  openGraph: {
    title: "Crypto Coin Development Company & Blockchain Experts",
    description:
      "As a leading crypto coin development company, LBM Solutions provides crypto services from coin creation to white paper consultation and ICO launches.",
    images: [
      {
        url: "https://www.lbmsolution.com/cryptocoin_page/banner.png",
      },
    ],
  },
};

export default function Layout({ children }) {
  const schema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: "Crypto Coin Development Company",
    image: "https://www.lbmsolution.com/cryptocoin_page/banner.png",
    description:
      "As a leading crypto coin development company, LBM Solutions provides crypto services from coin creation to white paper consultation and ICO launches.",
    brand: {
      "@type": "Brand",
      name: "LBM Solution",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.7",
      bestRating: "5",
      worstRating: "4",
      ratingCount: "557",
    },
  };

  return (
    <>
      {children}
      <Script
        id="ld-json-crypto-coin"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify(schema)}
      </Script>
    </>
  );
}
