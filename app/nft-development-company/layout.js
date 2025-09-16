import Script from "next/script";

export const metadata = {
  title: "Your Premier NFT Development Company - LBM Solutions",
  description:
    "As a leading NFT development company,  our NFTs developers provide custom NFT development services that are built on various blockchain platforms.",
  openGraph: {
    title: "Your Premier NFT Development Company - LBM Solutions",
    description:
      "As a leading NFT development company,  our NFTs developers provide custom NFT development services that are built on various blockchain platforms.",
    images: [
      {
        url: "https://www.lbmsolution.com/nft_page/banner.png",
      },
    ],
  },
};

export default function Layout({ children }) {
  const schema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: "NFT Development Company",
    image: "https://www.lbmsolution.com/nft_page/banner.png",
    description:
      "As a leading NFT development company,  our NFTs developers provide custom NFT development services that are built on various blockchain platforms.",
    brand: {
      "@type": "Brand",
      name: "LBM Solution",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.3",
      bestRating: "5",
      worstRating: "4",
      ratingCount: "5",
    },
  };

  return (
    <>
      {children}
      <Script
        id="ld-json-nft"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify(schema)}
      </Script>
    </>
  );
}
