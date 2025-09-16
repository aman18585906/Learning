import Script from "next/script";

export const metadata = {
  title: "Web Development Company | Custom Websites & Web Apps",
  description:
    "LBM Solution delivers custom web development services with 10+ years of experience. Secure, scalable websites and apps tailored to your business needs.",
  // If you want Open Graph, uncomment below:
  // openGraph: {
  //   title: "Web Development Company | Custom Websites & Web Apps",
  //   description:
  //     "LBM Solution delivers custom web development services with 10+ years of experience. Secure, scalable websites and apps tailored to your business needs.",
  //   images: [
  //     {
  //       url: "https://www.lbmsolution.com/website-development/banner.png",
  //     },
  //   ],
  // },
};

export default function Layout({ children }) {
  const schema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: "Website Development",
    image: "https://www.lbmsolution.com/website-development/banner.png",
    description:
      "LBM Solution delivers custom web development services with 10+ years of experience. Secure, scalable websites and apps tailored to your business needs.",
    brand: {
      "@type": "Brand",
      name: "LBM Solution",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      bestRating: "5",
      worstRating: "4",
      ratingCount: "670",
    },
  };

  return (
    <>
      {children}
      <Script
        id="ld-json-website-development"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify(schema)}
      </Script>
    </>
  );
}
