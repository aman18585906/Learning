import Script from "next/script";

export const metadata = {
  title: "Custom CRM Software Development Company For Your Business",
  description:
    "Our CRM Software Development Company offers personalized CRM applications to enhance productivity and customer engagement.",
  openGraph: {
    title: "Custom CRM Software Development Company For Your Business",
    description:
      "Our CRM Software Development Company offers personalized CRM applications to enhance productivity and customer engagement.",
    images: [
      {
        url: "https://www.lbmsolution.com/crm_page/banner.png",
      },
    ],
  },
};

export default function Layout({ children }) {
  return (
    <>
      <Script
        id="ld-json-schema-crm"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org/",
            "@type": "Product",
            name: "Custom CRM Development Company",
            image: "https://www.lbmsolution.com/crm_page/banner.png",
            description:
              "Our CRM Software Development Company offers personalized CRM applications to enhance productivity and customer engagement.",
            brand: {
              "@type": "Brand",
              name: "LBM Solution",
            },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.6",
              bestRating: "5",
              worstRating: "3",
              ratingCount: "540",
            },
          }),
        }}
      />
      <div>{children}</div>
    </>
  );
}
