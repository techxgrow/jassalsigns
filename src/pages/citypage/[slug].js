import React, { useState } from "react";
import Link from "next/link";
import AboutSection from "@/components/AboutSection";
import SeoHead from "@/components/SeoHead";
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
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cityData, getCityServiceCards } from "@/lib/cityData";

const FAQItem = ({ faq, isOpen, toggle }) => {
  return (
    <div className="border-b border-gray-100 last:border-0">
      <button
        onClick={toggle}
        className="w-full py-4 flex items-center justify-between text-left group transition-all"
      >
        <span
          className={`text-xl md:text-lg font-black uppercase tracking-tighter transition-colors duration-300 ${
            isOpen ? "text-[#ED1D26]" : "text-gray-900 group-hover:text-[#ED1D26]"
          }`}
        >
          {faq.question}
        </span>
        <div
          className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
            isOpen
              ? "bg-[#ED1D26] text-white rotate-180"
              : "bg-gray-50 text-gray-400 group-hover:bg-red-50 group-hover:text-[#ED1D26]"
          }`}
        >
          {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
        </div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-8 text-lg text-gray-600 font-medium leading-relaxed max-w-4xl">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const CityPage = ({ cityInfo }) => {
  const router = useRouter();
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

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
      src: "/products/product1.webp",
      rating: 5,
    },
  ];

  const slugLower = (info.slug || "").toLowerCase();

  if (info.isAreaPage) {
    const serviceSchema = {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": info.heroH1,
      "serviceType": `Custom Signs, Channel Letters, Storefront Signs, Pylon Signs & Vehicle Wraps in ${info.name}, AB`,
      "description": info.heroSubtitle,
      "url": `https://www.jassalsignsedm.com/citypage/${slugLower}`,
      "provider": {
        "@id": "https://www.jassalsignsedm.com/#localbusiness",
      },
      "areaServed": {
        "@type": "City",
        "name": `${info.name}, AB`,
      },
    };

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": (info.faqs || []).map((faq) => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer,
        },
      })),
    };

    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.jassalsignsedm.com",
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Areas We Serve",
          "item": "https://www.jassalsignsedm.com",
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": info.name,
          "item": `https://www.jassalsignsedm.com/citypage/${slugLower}`,
        },
      ],
    };

    const serviceCards = getCityServiceCards(info.name);

    return (
      <>
        <SeoHead
          title={info.title}
          description={info.description}
          path={`/citypage/${slugLower}`}
          noindex={!info.live}
        >
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
          />
        </SeoHead>
        <CityNavbar />

        {/* 1. Hero */}
        <CitySlider
          cityName={info.name}
          heroTitle={info.heroH1}
          heroSubtitle={info.heroSubtitle}
          imageFolder={info.headerImageFolder || "edmonton"}
        />

        {/* 2. Intro */}
        <section className="bg-white">
          <div className="max-w-[85vw] mx-auto pt-20 pb-8 px-4 md:px-0">
            <div className="relative mb-8 group p-8 md:p-12" data-aos="fade-up">
              <div className="absolute -inset-4 bg-gradient-to-r from-[#ED1D26]/5 to-transparent rounded-[40px] -z-10 group-hover:from-[#ED1D26]/10 transition-all duration-700"></div>
              <h2 className="text-2xl md:text-4xl font-black text-gray-900 mb-6 uppercase tracking-tighter">
                {info.introHeading}
              </h2>
              <p className="text-lg md:text-xl font-semibold text-gray-800 text-justify leading-relaxed">
                {info.introBody}
              </p>
            </div>
          </div>
        </section>

        {/* 3. Signs We Make */}
        <section className="bg-white py-8">
          <div className="max-w-[1400px] mx-auto px-6 text-center mb-10" data-aos="fade-up">
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tighter uppercase">
              Signs We Make for {info.name} Businesses
            </h2>
          </div>
          <OurServices items={serviceCards} />
        </section>

        {/* 4. How We Work */}
        <section className="bg-white">
          <div className="max-w-[85vw] mx-auto py-16 px-4 md:px-0">
            <div className="relative group p-8 md:p-12" data-aos="fade-up">
              <div className="absolute -inset-4 bg-gradient-to-r from-[#ED1D26]/5 to-transparent rounded-[40px] -z-10 group-hover:from-[#ED1D26]/10 transition-all duration-700"></div>
              <h2 className="text-2xl md:text-4xl font-black text-gray-900 mb-6 uppercase tracking-tighter">
                {info.howWeWorkHeading}
              </h2>
              <p className="text-lg md:text-xl font-semibold text-gray-800 text-justify leading-relaxed">
                {info.howWeWorkBody}
              </p>
            </div>
          </div>
        </section>

        {/* 5. Portfolio / Gallery Strip */}
        <Element name="gallerySection">
          <SignageGallery />
        </Element>

        {/* 6. Testimonials */}
        <Testimonials testimonials={testimonialsData} autoplay="true" />

        {/* 7. FAQ */}
        <section className="bg-white py-24 border-t border-gray-100">
          <div className="max-w-[85vw] mx-auto px-4 md:px-0">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-16">
              <div data-aos="fade-right">
                <h4 className="text-[#ED1D26] font-black uppercase tracking-[0.4em] text-xs mb-4">
                  Got Questions?
                </h4>
                <h2 className="text-4xl md:text-5xl font-black text-gray-900 leading-[0.95] tracking-tighter uppercase mb-6">
                  Frequently Asked Questions About Signs in {info.name}
                </h2>
              </div>

              <div className="space-y-2" data-aos="fade-left">
                {(info.faqs || []).map((faq, index) => (
                  <FAQItem
                    key={index}
                    faq={faq}
                    isOpen={openFaqIndex === index}
                    toggle={() =>
                      setOpenFaqIndex(openFaqIndex === index ? null : index)
                    }
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 8. Closing */}
        <section className="bg-white">
          <div className="max-w-[85vw] mx-auto px-4 md:px-0 pb-12">
            <div
              className="bg-gray-50 p-12 md:p-20 rounded-[50px] text-center mb-12"
              data-aos="zoom-in"
            >
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-black text-gray-900 mb-6 uppercase tracking-tighter">
                {info.closingHeading}
              </h3>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-5xl mx-auto font-medium whitespace-pre-line text-center">
                {info.closingBody}
              </p>
              <Link href="/contact">
                <button className="mt-8 px-8 py-4 bg-[#ED1D26] text-white rounded-full font-bold text-lg hover:bg-red-600 transition-all duration-300">
                  Get a Free Quote
                </button>
              </Link>
            </div>
          </div>
        </section>

        <Element name="contactSection">
          <ContactUs city={info.name} phone={info.phone} />
        </Element>
        <CityFooter />
      </>
    );
  }

  // Dynamic Local Business AreaServed Schema for Search Engines & LLMs (legacy non-live pages)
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
      <SeoHead
        title={info.title}
        description={info.description}
        path={`/citypage/${(info.slug || "").toLowerCase()}`}
        noindex={!info.live}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localSchema) }}
        />
      </SeoHead>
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
  const paths = Object.values(cityData)
    .filter((city) => (city.slug || "").toLowerCase() !== "edmonton")
    .map((city) => ({
      params: { slug: (city.slug || "").toLowerCase() },
    }));

  return {
    paths,
    fallback: "blocking",
  };
}

export async function getStaticProps({ params }) {
  const rawSlug = params?.slug || "";
  const normalized = rawSlug.toLowerCase();

  if (normalized === "edmonton") {
    return {
      redirect: {
        destination: "/",
        permanent: true,
      },
    };
  }

  const data = Object.values(cityData).find(
    (c) => (c.slug || "").toLowerCase() === normalized
  ) || null;

  if (!data) {
    return {
      notFound: true,
    };
  }

  if (data.isAreaPage && rawSlug !== normalized) {
    return {
      redirect: {
        destination: `/citypage/${normalized}`,
        permanent: true,
      },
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

