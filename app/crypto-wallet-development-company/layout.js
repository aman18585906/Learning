import Script from "next/script";

export const metadata = {
  title: "Crypto Wallet Development Services - LBM Solution",
  description:
    "LBM Solution is a top crypto wallet development company, offering secure, scalable, and customizable wallets for web, mobile, NFT, and DeFi.",
  openGraph: {
    title: "Crypto Wallet Development Services - LBM Solution",
    description:
      "LBM Solution is a top crypto wallet development company, offering secure, scalable, and customizable wallets for web, mobile, NFT, and DeFi.",
    // images: [
    //   {
    //     url: "https://www.lbmsolution.com/trading_bot_page/banner.png",
    //   },
    // ],
  },
};

export default function Layout({ children }) {
  const schema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: "Crypto Wallet Development Company",
    image: "https://www.lbmsolution.com/cryptwalletImg/banner.png",
    description:
      "LBM Solution is a top crypto wallet development company, offering secure, scalable, and customizable wallets for web, mobile, NFT, and DeFi.",
    brand: {
      "@type": "Brand",
      name: "LBM Solution",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.6",
      bestRating: "5",
      worstRating: "4",
      ratingCount: "480",
    },
  };

  return (
    <>
      {children}
      <Script
        id="ld-json-crypto-wallet"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify(schema)}
      </Script>
    </>
  );
}
