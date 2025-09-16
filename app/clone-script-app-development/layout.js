import Script from "next/script";

export const metadata = {
  title: "On-Demand Mobile Clone Application Development Company",
  description:
    "We are a leading clone app development company offering bespoke mobile clone apps for IOS & Android like Uber, Zomato, Opensea and tinder etc.",
};

export default function Layout({ children }) {
  return (
    <>
      <Script
        id="ld-json-schema-clone-script"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org/",
            "@type": "Product",
            name: "Clone Script App Development",
            image: "https://www.lbmsolution.com/clone_script/banner.png",
            description:
              "We are a leading clone app development company offering bespoke mobile clone apps for IOS and Android like Uber, Zomato, Opensea and tinder etc.",
            brand: {
              "@type": "Brand",
              name: "LBM Solution",
            },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.6",
              bestRating: "5",
              worstRating: "3",
              ratingCount: "470",
            },
          }),
        }}
      />
      <div>{children}</div>
    </>
  );
}

