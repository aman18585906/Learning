import Script from "next/script";

export const metadata = {
  title: "Mobile App Development Services - Build Your Dream App Today!",
  description:
    "At LBM Solutions, we offer affordable mobile app development services for all industries. We specialize in iOS, Android & cross-platform mobile apps. ",
  openGraph: {
    title: "Mobile App Development Services - Build Your Dream App Today!",
    description:
      "At LBM Solutions, we offer affordable mobile app development services for all industries. We specialize in iOS, Android & cross-platform mobile apps. ",
    images: [
      {
        url: "https://www.lbmsolution.com/mobile_app_page/banner.png",
      },
    ],
  },
};

export default function Layout({ children }) {
  return (
    <>
      <Script
        id="ld-json-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org/",
            "@type": "Product",
            name: "Mobile App Development Services",
            image:
              "https://www.lbmsolution.com/mobile_app_page/banner.png",
            description:
              "At LBM Solutions, we offer affordable mobile app development services for all industries. We specialize in iOS, Android & cross-platform mobile apps.",
            brand: {
              "@type": "Brand",
              name: "LBM Solution",
            },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.8",
              bestRating: "5",
              worstRating: "4",
              ratingCount: "420",
            },
          }),
        }}
      />
      <div>{children}</div>
    </>
  );
}
