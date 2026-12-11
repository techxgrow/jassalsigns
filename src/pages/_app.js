import "@/styles/globals.css";
import "@/styles/MarqueeText.css";
import Head from "next/head";
import { Toaster } from "react-hot-toast";
import { FACEBOOK_URL } from "@/lib/constants";

export default function App({ Component, pageProps }) {
  const globalSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.jassalsignsedm.com/#organization",
        "name": "Jassal Signs",
        "url": "https://www.jassalsignsedm.com",
        "logo": "https://www.jassalsignsedm.com/logo.png",
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+1-780-437-7790",
          "contactType": "customer service",
          "email": "jrbsigns@gmail.com",
          "areaServed": "CA",
          "availableLanguage": "en"
        },
        "sameAs": [
          FACEBOOK_URL,
          "https://www.instagram.com/jassal_signs/",
          "https://www.linkedin.com/company/jassalsigns/"
        ]
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://www.jassalsignsedm.com/#localbusiness",
        "name": "Jassal Signs",
        "image": "https://www.jassalsignsedm.com/logo.png",
        "url": "https://www.jassalsignsedm.com",
        "telephone": "+1-780-437-7790",
        "email": "jrbsigns@gmail.com",
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "9888 47 Ave NW",
          "addressLocality": "Edmonton",
          "addressRegion": "AB",
          "postalCode": "T6E 5P3",
          "addressCountry": "CA"
        },
        "areaServed": [
          { "@type": "City", "name": "Edmonton, AB" },
          { "@type": "City", "name": "St. Albert, AB" },
          { "@type": "City", "name": "Sherwood Park, AB" },
          { "@type": "City", "name": "Spruce Grove, AB" },
          { "@type": "City", "name": "Stony Plain, AB" },
          { "@type": "City", "name": "Leduc, AB" },
          { "@type": "City", "name": "Fort Saskatchewan, AB" },
          { "@type": "City", "name": "Beaumont, AB" },
          { "@type": "City", "name": "Red Deer, AB" },
          { "@type": "City", "name": "Calgary, AB" },
          { "@type": "AdministrativeArea", "name": "Alberta" }
        ],
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 53.48422,
          "longitude": -113.48839
        },
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          "opens": "09:00",
          "closes": "17:00"
        }
      }
    ]
  };

  return (
    <main>
      <Head>
        <link rel="icon" href="/favicon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalSchema) }}
        />
      </Head>
      <Component {...pageProps} />
      <Toaster position="top-center" reverseOrder={false} />
      {/* new branch */}
    </main>
  );
}
