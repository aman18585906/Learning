
import Script from "next/script";

export const metadata = {
  title: "Industry-leading dApp Development Company & Services",
  description:
    "Build Secure decentralized applications with LBM Solutions - a leading dApp development company. We offers cost-effective dApp development Services.",
  openGraph: {
    title: "Industry-leading dApp Development Company & Services",
    description:
      "Build Secure decentralized applications with LBM Solutions - a leading dApp development company. We offers cost-effective dApp development Services.",
    images: [
      {
        url: "https://www.lbmsolution.com/dapp_page/banner.png",
      },
    ],
  },
};

export default function Layout({ children }) {
  const schema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: "Dapp Development Services",
    image: "https://www.lbmsolution.com/dapp_page/banner.png",
    description:
      "Build Secure decentralized applications with LBM Solutions - a leading dApp development company. We offers cost-effective dApp development Services.",
    brand: {
      "@type": "Brand",
      name: "LBM Solution",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      bestRating: "5",
      worstRating: "3",
      ratingCount: "630",
    },
  };

  return (
    <>
      {children}
      <Script
        id="ld-json-dapp"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify(schema)}
      </Script>
    </>
  );
}
