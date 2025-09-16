import Script from "next/script";

export const metadata = {
  title: "Play to Earn Game Development Company | P2E Game Experts",
  description:
    "We are a leading play-to-earn game development company, creating profitable play to earn games. We offer end-to-end services from concept to launch.",
  openGraph: {
    title: "Play to Earn Game Development Company | P2E Game Experts",
    description:
      "We are a leading play-to-earn game development company, creating profitable play to earn games. We offer end-to-end services from concept to launch.",
    images: [
      {
        url: "https://www.lbmsolution.com/play_to_earn/banner.png",
      },
    ],
  },
};

export default function Layout({ children }) {
  const schema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: "Play to Earn Game Development",
    image: "https://www.lbmsolution.com/play_to_earn/banner.png",
    description:
      "We are a leading play-to-earn game development company, creating profitable play to earn games. We offer end-to-end services from concept to launch.",
    brand: {
      "@type": "Brand",
      name: "LBM Solution",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      bestRating: "5",
      worstRating: "4",
      ratingCount: "780",
    },
  };

  return (
    <>
      {children}
      <Script
        id="ld-json-play-to-earn"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify(schema)}
      </Script>
    </>
  );
}
