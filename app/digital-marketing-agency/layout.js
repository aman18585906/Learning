import Script from "next/script";

export const metadata = {
  title: "Leading Digital Marketing Agency | LBM Solution",
  description:
    "Partner with LBM Solutions, a leading digital marketing agency, for expert strategies that enhance visibility, increase conversions, and grow your business.",
};

export default function Layout({ children }) {
  const schema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: "Digital Marketing Agency",
    image: "https://www.lbmsolution.com/digital_marketing_agency/banner.png",
    description:
      "Partner with LBM Solutions, a leading digital marketing agency, for expert strategies that enhance visibility, increase conversions, and grow your business.",
    brand: {
      "@type": "Brand",
      name: "LBM Solution",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.7",
      bestRating: "5",
      worstRating: "3",
      ratingCount: "740",
    },
  };

  return (
    <>
      {children}
      <Script
        id="ld-json-digital-marketing-agency"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify(schema)}
      </Script>
    </>
  );
}
