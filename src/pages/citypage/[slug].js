import AboutSection from "@/components/AboutSection";
import Head from "next/head";
import BlogsSection from "@/components/BlogSection";
import CityFooter from "@/components/CityFooter";
import CitySlider from "@/components/CitySlider";
import ContactUs from "@/components/ContactUs";
import ExpertMediaAgency from "@/components/ExpertMediaAgency";
import MarqueeText from "@/components/MarqueeText";
import CityNavbar from "@/components/navbar/CityNavbar";
import OurServices from "@/components/our-services";
import OurClients from "@/components/OurClients";
import SignageGallery from "@/components/SignageGallery";
import Testimonials from "@/components/Testimonials";
import { useRouter } from "next/router";
import { Element } from "react-scroll";
import { cityData } from "@/lib/cityData";

const CityPage = ({ cityInfo }) => {
  const router = useRouter();

  // If page is loading during dynamic routing
  if (router.isFallback) {
    return <div className="min-h-screen bg-black text-white flex items-center justify-center">Loading...</div>;
  }

  // Fallback to safety default if cityInfo isn't supplied
  const info = cityInfo || {
    name: "Alberta",
    province: "AB",
    title: "Custom Signage Solutions | Jassal Signs",
    description: "Jassal Signs offers premium custom signs, channel letters, and commercial printing across Alberta. Get a free quote today!",
    phone: "+1 (780) 437-7790",
    address: "Alberta, Canada",
    mapEmbed: "https://maps.google.com/maps?q=9888+47+Ave+NW,+Edmonton,+AB+T6E+5P3&t=&z=15&ie=UTF8&iwloc=&output=embed",
    localContext: "Jassal Signs offers custom signage, pylon signs, and vehicle wraps for businesses across Alberta, backed by over 20+ years of visual craftsmanship."
  };

  const testimonialsData = [
    {
      name: "Vita Denture Clinic",
      designation: "CEO, Tech Innovations",
      comments:
        "I am so thankful to Jassal Signs and Harry. We had an event for which Jassal Signs made our banner. We forgot to pick it up before their closing, and after our frantic call after hours, Harry called and text, and eventually delivered the banner to us. The banner looked great, but the services above and beyond... Thank you",
      src: "/products/product2.jpg",
      rating: 5,
    },
    {
      name: "Meenu Dahal",
      designation: "Marketing Head, Creative Agency",
      comments:
        "I am super happy with the products and the customer services (especially Gagan, Vik and the receptionist were very professional and they know what they are doing. I would highly recommend everyone to this shop for any kinds of banners, signs, printings, poster and etc.",
      src: "/products/product3.png",
      rating: 4,
    },
    {
      name: "Armaan Dhaliwal",
      designation: "Founder, Startup Hub",
      comments:
        "Throughout the whole buying experience from walking in with no vision to walking out with the most eye catching sign, Jassal Signs was like no other when it comes to customer service. I was treated like family, not a customer, which I was surprised about as most competitors don’t give this level of care. ",
      src: "/products/product1.jpg",
      rating: 5,
    },
  ];

  // Dynamic Local Business AreaServed Schema for Search Engines & LLMs
  const localSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": `Jassal Signs - Edmonton Signage Company Serving ${info.name}`,
    "image": "https://www.jassalsignsedm.com/logo.png",
    "url": `https://www.jassalsignsedm.com/citypage/${(info.slug || "").toUpperCase()}`,
    "telephone": "+1-780-437-7790",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": info.name,
      "addressRegion": info.province,
      "addressCountry": "CA"
    },
    "areaServed": {
      "@type": "AdministrativeArea",
      "name": info.name
    },
    "parentOrganization": {
      "@type": "LocalBusiness",
      "name": "Jassal Signs (Headquarters)",
      "url": "https://www.jassalsignsedm.com",
      "priceRange": "$$",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "9888 47 Ave NW",
        "addressLocality": "Edmonton",
        "addressRegion": "AB",
        "postalCode": "T6E 5P3",
        "addressCountry": "CA"
      }
    }
  };

  return (
    <>
      <Head>
        <title>{info.title}</title>
        <meta name="description" content={info.description} />
        <meta name="robots" content="noindex, follow" />
        <link rel="canonical" href={`https://www.jassalsignsedm.com/citypage/${(info.slug || "").toLowerCase()}`} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localSchema) }}
        />
      </Head>
      <CityNavbar />
      <CitySlider cityName={info.name} />
      <Element name="productSection">
        <AboutSection cityName={info.name} localContext={info.localContext} />
      </Element>

      <OurServices />

      <MarqueeText />
      <Testimonials testimonials={testimonialsData} autoplay="true" />
      <Element name="gallerySection">
        <SignageGallery />
      </Element>

      <ExpertMediaAgency />

      <Element name="blogsSection" className="border border-black ">
        <BlogsSection />
      </Element>

      <OurClients />

      <Element name="contactSection">
        <ContactUs 
          city={info.name} 
          address={info.address} 
          phone={info.phone} 
          mapEmbed={info.mapEmbed} 
        />
      </Element>
      {/* <CityPlacesSection />  */}
      <CityFooter />
    </>
  );
};

export async function getStaticPaths() {
  const cityKeys = Object.keys(cityData);
  const paths = cityKeys.map((key) => ({
    params: { slug: key.toLowerCase() },
  }));

  return {
    paths,
    fallback: "blocking",
  };
}

export async function getStaticProps({ params }) {
  const rawSlug = params?.slug || "";
  const slug = rawSlug.toUpperCase();
  const data = cityData[slug] || null;

  if (!data) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      cityInfo: data,
    },
    revalidate: 3600,
  };
}

export default CityPage;

