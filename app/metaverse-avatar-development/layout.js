import Script from "next/script";

export const metadata = {
  title: "Innovative Metaverse Avatar Development Company",
  description:
    "LBM, a premier metaverse avatar development company, offers tailored metaverse development services to create your 2D and 3D metaverse avatars.",
  openGraph: {
    title: "Innovative Metaverse Avatar Development Company",
    description:
      "LBM, a premier metaverse avatar development company, offers tailored metaverse development services to create your 2D and 3D metaverse avatars.",
    images: [
      {
        url: "https://www.lbmsolution.com/metaverse_avatar_page/banner.png",
      },
    ],
  },
};

export default function Layout({ children }) {
  const schema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: "Metaverse Avatar Development",
    image: "https://www.lbmsolution.com/metaverse_avatar_page/banner.png",
    description:
      "LBM, a premier metaverse avatar development company, offers tailored metaverse development services to create your 2D and 3D metaverse avatars.",
    brand: {
      "@type": "Brand",
      name: "LBM Solution",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.6",
      bestRating: "5",
      worstRating: "4",
      ratingCount: "540",
    },
  };

  return (
    <>
      {children}
      <Script
        id="ld-json-metaverse-avatar"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify(schema)}
      </Script>
    </>
  );
}
