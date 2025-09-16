import Script from "next/script";

export const metadata = {
  title: "Custom Enterprise Software Development | LBM Solutions",
  description:
    "LBM Solutions delivers high-quality custom software development services to transform business workflows and drive success with scalable solutions.",
  openGraph: {
    title: "Custom Enterprise Software Development | LBM Solutions",
    description:
      "LBM Solutions delivers high-quality custom software development services to transform business workflows and drive success with scalable solutions.",
    images: [
      {
        url: "https://www.lbmsolution.com/software_dev_Page/banner.png",
      },
    ],
  },
};

export default function Layout({ children }) {
  return (
    <>
      <Script
        id="ld-json-schema-software"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org/",
            "@type": "Product",
            name: "Custom Software Development Services",
            image:
              "https://www.lbmsolution.com/software_dev_Page/banner.png",
            description:
              "LBM Solutions delivers high-quality custom software development services to transform business workflows and drive success with scalable solutions.",
            brand: {
              "@type": "Brand",
              name: "LBM Solution",
            },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.8",
              bestRating: "5",
              worstRating: "4",
              ratingCount: "750",
            },
          }),
        }}
      />
      <div>{children}</div>
    </>
  );
}
