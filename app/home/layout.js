


import Script from "next/script";

export default function Layout({ children }) {
  const schemaData = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "LBM Solution",
      "url": "https://www.lbmsolution.com/",
      "logo": "https://www.lbmsolution.com/headerImg/black-logo.png",
      "sameAs": [
        "https://www.facebook.com/lbmsolutionspvtltd",
        "https://x.com/LBMsolutions_",
        "https://www.instagram.com/lbmsolutions/",
        "https://www.youtube.com/@LBMSolutions",
        "https://www.linkedin.com/company/lbm-solutions/"
      ]
    },
    {
      "@context": "https://schema.org/",
      "@type": "WebSite",
      "name": "LBM Solution",
      "url": "https://www.lbmsolution.com/",
      "potentialAction": {
        "@type": "SearchAction",
        "target": "{search_term_string}",
        "query-input": "required name=search_term_string"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": "LBM Solutions",
      "image": "https://www.lbmsolution.com/headerImg/black-logo.png",
      "@id": "",
      "url": "https://www.lbmsolution.com",
      "telephone": "+91 8448443318",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "E-275, Industrial Area, Sector 75, Sahibzada Ajit Singh Nagar",
        "addressLocality": "Mohali",
        "postalCode": "140308",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 30.698729,
        "longitude": 76.68913599999999
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday"
        ],
        "opens": "09:30",
        "closes": "18:30"
      },
      "sameAs": [
        "https://www.facebook.com/lbmsolutionspvtltd",
        "https://x.com/LBMsolutions_",
        "https://www.instagram.com/lbmsolutions/",
        "https://www.youtube.com/@LBMSolutions",
        "https://www.linkedin.com/company/lbm-solutions/"
      ]
    }
  ];

  return (
    <>
      <Script
        id="lbm-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
   
      

      <div>{children}</div>
      
    </>
  );
}



