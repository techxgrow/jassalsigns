import { useRouter } from "next/router";
import SeoHead from "@/components/SeoHead";
import { data } from "../../../assets/data";
import React, { useEffect } from "react";
import ProductNavbar from "@/components/navbar/ProductNavbar";
import AOS from "aos";
import "aos/dist/aos.css";
import { motion, AnimatePresence } from "framer-motion";
import { PhotoProvider, PhotoView } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";
import ConsultationForm from "@/components/ui/ConsultationForm";
import ProductsFooter from "@/components/ProductsFooter";
import { Element, Link as ScrollLink } from "react-scroll";
import CityFooter from "@/components/CityFooter";
import CityNavbar from "@/components/navbar/CityNavbar";
import {
  CheckCircle2,
  ChevronRight,
  Quote,
  ArrowDown,
  Sparkles,
  Plus,
  Minus,
  Building2,
  Stethoscope,
  ShoppingBag,
  Utensils,
  GraduationCap,
  Dumbbell,
  Home,
  Factory,
} from "lucide-react";

const iconMap = {
  Building2,
  Stethoscope,
  ShoppingBag,
  Utensils,
  GraduationCap,
  Dumbbell,
  Home,
  Factory,
  Sparkles,
};

function renderTextWithLinks(text) {
  if (!text || typeof text !== "string") return text;
  const parts = [];
  const regex = /\[([^\]]+)\]\(([^)]+)\)/g;
  let lastIndex = 0;
  let match;
  let key = 0;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const href = match[2].replace(/^https:\/\/claude\.ai/, "");
    parts.push(
      <Link
        key={key++}
        href={href}
        className="text-[#ED1D26] font-bold underline hover:text-black transition-colors"
      >
        {match[1]}
      </Link>
    );
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts.length > 0 ? parts : text;
}
import fs from "fs";
import path from "path";
import Link from "next/link";

const ProductPage = ({ slug: propSlug, productData, initialGalleryImages = [] }) => {
  const router = useRouter();
  const slug = propSlug || router.query.slug;

  const [openFaqIndex, setOpenFaqIndex] = React.useState(null);
  const [galleryImages, setGalleryImages] = React.useState(initialGalleryImages);
  const [galleryPage, setGalleryPage] = React.useState(1);
  const imagesPerPage = 12; // 3 rows * 4 columns = 12 images

  useEffect(() => {
    setGalleryPage(1);
  }, [slug]);

  useEffect(() => {
    AOS.init({ duration: 1000, mirror: true, once: true, offset: 50 });
    AOS.refresh();
  }, []);

  useEffect(() => {
    if (initialGalleryImages && initialGalleryImages.length > 0) {
      setGalleryImages(initialGalleryImages);
    } else if (slug && data.productPage[slug]) {
      // Fallback dynamic gallery images fetch if not provided statically
      fetch(`/api/gallery/${slug}`)
        .then((res) => {
          if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
          }
          const contentType = res.headers.get("content-type");
          if (!contentType || !contentType.includes("application/json")) {
            throw new TypeError("Expected JSON response from server");
          }
          return res.json();
        })
        .then((data) => {
          if (data && data.length > 0) {
            setGalleryImages(data);
          }
        })
        .catch((err) => console.error("Error fetching gallery images", err));
    }
  }, [slug, initialGalleryImages]);

  if (router.isFallback) {
    return <div className="min-h-screen bg-white flex items-center justify-center">Loading...</div>;
  }

  if (!slug || !data.productPage[slug]) {
    return <div className="min-h-screen bg-white"></div>;
  }

  const totalPages = Math.ceil(galleryImages.length / imagesPerPage);
  const indexOfLastImage = galleryPage * imagesPerPage;
  const indexOfFirstImage = indexOfLastImage - imagesPerPage;
  const currentImages = galleryImages.slice(indexOfFirstImage, indexOfLastImage);

  const aosAnimations = [
    "fade-up",
    "zoom-in",
    "fade-down",
    "fade-right",
    "fade-left",
  ];

  const faqs = [
    {
      question: "How long does the installation process typically take?",
      answer:
        "The installation timeline depends on the complexity and size of the sign. Simple indoor signs or vehicle wraps can be completed in a few hours, while larger outdoor structures or channel letters may take 1-2 days. We always provide a clear schedule during the consultation.",
    },
    {
      question: "Do I need a city permit for my outdoor signage?",
      answer:
        "Most outdoor signs require a municipal permit. Our team handles the entire permitting process for you, including engineering drawings and structural compliance, ensuring your sign meets all local bylaws and regulations.",
    },
    {
      question: "What kind of warranty do you provide on your signage?",
      answer:
        "We offer a comprehensive warranty on both materials and craftsmanship. Typically, our LED components and vinyl products come with a 3-5 year manufacturer warranty, and we stand by our professional installation for long-term durability.",
    },
    {
      question: "Can you help me with the design if I don't have artwork?",
      answer:
        "Absolutely! Our in-house design team specializes in signage aesthetics. We'll collaborate with you to create high-impact, professional designs that align perfectly with your brand identity and visibility goals.",
    },
  ];

  const FAQItem = ({ faq, isOpen, toggle }) => {
    return (
      <div className="border-b border-gray-100 last:border-0">
        <button
          onClick={toggle}
          className="w-full py-4 flex items-center justify-between text-left group transition-all"
        >
          <span
            className={`text-xl md:text-lg font-black uppercase tracking-tighter transition-colors duration-300 ${isOpen ? "text-[#ED1D26]" : "text-gray-900 group-hover:text-[#ED1D26]"}`}
          >
            {faq.question}
          </span>
          <div
            className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${isOpen ? "bg-[#ED1D26] text-white rotate-180" : "bg-gray-50 text-gray-400 group-hover:bg-red-50 group-hover:text-[#ED1D26]"}`}
          >
            {isOpen ? (
              <Minus className="w-5 h-5" />
            ) : (
              <Plus className="w-5 h-5" />
            )}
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

  const currentFaqs = data.productPage[slug]?.consultationObj?.faqs || faqs;
  
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": currentFaqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  const productSeoTitles = {
    indoorsigns: "Indoor Signs Edmonton | Lobby & Acrylic Signs | Jassal Signs",
    outdoorsigns: "Outdoor Signs Edmonton | Storefront Signs | Jassal Signs",
    vehiclewraps: "Vehicle Wraps Edmonton | Car & Fleet Wraps | Jassal Signs",
    channelletters: "Channel Letters Edmonton | LED Signs | Jassal Signs",
    pylonsigns: "Pylon Signs Edmonton | Pylon & Monument Signs | Jassal Signs",
    printmedia: "Commercial Printing Edmonton | Banners & Decals | Jassal Signs",
    otherproducts: "Specialty & Safety Signs Edmonton | Jassal Signs",
    fleetwraps: "Fleet Wraps Edmonton | Fleet Graphics | Jassal Signs",
    vehicledecals: "Vehicle Decals Edmonton | Truck & Car Lettering | Jassal Signs",
    storefrontsigns: "Storefront Signs Edmonton | Retail Store Signs | Jassal Signs",
    wallgraphics: "Wall Graphics Edmonton | Murals & Large Format | Jassal Signs",
    ledsigns: "LED Signs Edmonton | Digital & Electronic Signs | Jassal Signs",
    monumentsigns: "Monument Signs Edmonton | Entrance & Ground Signs | Jassal Signs",
    signrepair: "Sign Repair Edmonton | Sign Maintenance & LED Retrofit | Jassal Signs",
  };

  const productSeoDescriptions = {
    indoorsigns: "Lobby, acrylic, wayfinding and office signs for Edmonton businesses, made and installed in-house. Get a free quote: (780) 437-7790.",
    outdoorsigns: "Storefront, building and exterior business signs, built for Edmonton winters. Design, permits and install. Call (780) 437-7790.",
    vehiclewraps: "Full and partial vehicle wraps and fleet graphics in Edmonton, printed and installed in-house. Get a free quote: (780) 437-7790.",
    channelletters: "Front-lit, halo-lit and dual-lit channel letters, designed, permitted, built and installed by Jassal Signs in Edmonton. Free quote: (780) 437-7790.",
    pylonsigns: "Custom pylon and monument signs for Edmonton plazas and businesses, from permit to install. Get a free quote: (780) 437-7790.",
    printmedia: "Large format banners, decals and business print in Edmonton with fast turnaround. Get a free quote: (780) 437-7790.",
    otherproducts: "Custom safety, regulatory and specialty signage for Edmonton sites and businesses. Get a free quote: (780) 437-7790.",
    fleetwraps: "Fleet wraps and fleet graphics for Edmonton businesses, designed once and matched across every truck, van and trailer. Free quote: (780) 437-7790.",
    vehicledecals: "Custom vehicle decals and lettering in Edmonton for trucks, vans and cars: logos, phone numbers and DOT numbers. Free quote: (780) 437-7790.",
    storefrontsigns: "Custom storefront signs in Edmonton: channel letters, lightboxes and fascia signs, designed, permitted and installed in-house. Free quote: (780) 437-7790.",
    wallgraphics: "Custom wall graphics, wall murals and large format prints for Edmonton offices, restaurants and stores, printed and installed in-house. Free quote: (780) 437-7790.",
    ledsigns: "LED and digital signs in Edmonton: message centres, illuminated signs and LED retrofits, designed, permitted and installed. Free quote: (780) 437-7790.",
    monumentsigns: "Custom monument signs in Edmonton for offices, clinics, plazas and churches, designed, permitted and installed in-house. Free quote: (780) 437-7790.",
    signrepair: "Sign repair and maintenance in Edmonton: lighting repairs, LED retrofits, new faces and sign removal for all sign types. Call (780) 437-7790.",
  };

  const pageTitle = productSeoTitles[slug] || "Custom Signs in Edmonton, AB | Jassal Signs";
  const pageDesc = productSeoDescriptions[slug] || "Explore premium custom signage solutions by Jassal Signs in Edmonton, AB. Call (780) 437-7790 for a free quote.";
  const heroSubtitle = Array.isArray(data.productPage[slug]?.subHeading)
    ? data.productPage[slug].subHeading.join(" ")
    : data.productPage[slug]?.subHeading;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": data.productPage[slug]?.heading || pageTitle,
    "serviceType": data.productPage[slug]?.heading || "Signage Services",
    "description": heroSubtitle || pageDesc,
    "url": `https://www.jassalsignsedm.com/products/${slug}`,
    "provider": {
      "@id": "https://www.jassalsignsedm.com/#localbusiness"
    },
    "areaServed": [
      { "@type": "City", "name": "Edmonton, AB" },
      { "@type": "City", "name": "St. Albert, AB" },
      { "@type": "City", "name": "Sherwood Park, AB" },
      { "@type": "City", "name": "Spruce Grove, AB" },
      { "@type": "City", "name": "Leduc, AB" },
      { "@type": "City", "name": "Red Deer, AB" },
      { "@type": "City", "name": "Calgary, AB" }
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Signage Products",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": data.productPage[slug]?.heading || "Signage Services"
          }
        }
      ]
    }
  };

  return (
    <div className="bg-white text-black font-grotesk overflow-x-hidden">
      <SeoHead
        title={pageTitle}
        description={pageDesc}
        path={`/products/${slug}`}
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
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Home",
                  "item": "https://www.jassalsignsedm.com"
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": "Products",
                  "item": "https://www.jassalsignsedm.com/products"
                },
                {
                  "@type": "ListItem",
                  "position": 3,
                  "name": data.productPage[slug]?.heading || pageTitle,
                  "item": `https://www.jassalsignsedm.com/products/${slug}`
                }
              ]
            })
          }}
        />
      </SeoHead>
      <CityNavbar />

      {/* Cinematic Hero Start */}
      <section className="relative h-[60vh] md:h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Animated Background Image */}
        <div
          className="absolute inset-0 bg-center bg-cover scale-110 animate-pulse-slow"
          style={{
            backgroundImage: data.productPage[slug]?.heroImage
              ? `url('${data.productPage[slug].heroImage}')`
              : slug
              ? `url(/productsimages/${slug === "printmedia" ? "printmedia.jpg" : `${slug}.webp`})`
              : "none",
          }}
        >
          {/* Fallback for image loading or mobile specific */}
          <div className="absolute inset-0 bg-gray-900"></div>
          <div
            className="absolute inset-0 bg-center bg-cover opacity-60"
            style={{
              backgroundImage: data.productPage[slug]?.heroImage
                ? `url('${data.productPage[slug].heroImage}')`
                : slug
                ? `url(/productsimages/${slug === "printmedia" ? "printmedia.jpg" : `${slug}.webp`})`
                : "none",
            }}
          ></div>

          {/* Elite Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/90 z-10"></div>

          {/* Texture Overlay */}
          <div
            className="absolute inset-0 opacity-20 mix-blend-overlay z-10"
            style={{
              backgroundImage:
                "url('https://www.transparenttextures.com/patterns/carbon-fibre.png')",
            }}
          ></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-20 max-w-[85vw] mx-auto w-full text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {/* Breadcrumb / Category */}
            <div
              className="flex items-center justify-center gap-3 mb-4"
              data-aos="fade-down"
            >
              <span className="w-8 h-[1px] bg-[#ED1D26]"></span>
              <span className="text-[#ED1D26] font-bold uppercase tracking-[0.4em] text-xs md:text-sm">
                {data.productPage[slug]?.eyebrow || "Elite Signage Solutions"}
              </span>
              <span className="w-8 h-[1px] bg-[#ED1D26]"></span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl md:text-5xl font-black text-white leading-[0.9] md:leading-[1.0] uppercase tracking-tighter mb-4 drop-shadow-2xl px-4">
              {data.productPage[slug]?.heroTitle ? (
                <>
                  {data.productPage[slug].heroTitle.line1} <br />
                  <span className="text-[#ED1D26]">
                    {data.productPage[slug].heroTitle.line2}
                  </span>
                </>
              ) : (
                <>
                  {data.productPage[slug]?.heading
                    ?.split(" ")
                    .slice(0, -1)
                    .join(" ")}{" "}
                  <br />
                  <span className="text-[#ED1D26]">
                    {data.productPage[slug]?.heading?.split(" ").slice(-1)}
                  </span>
                </>
              )}
            </h1>

            {/* Subtext */}
            {data.productPage[slug]?.subHeading ? (
              <div
                className="text-gray-300 text-base md:text-xl font-medium max-w-3xl mx-auto leading-relaxed px-6 space-y-4"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                {Array.isArray(data.productPage[slug].subHeading) ? (
                  data.productPage[slug].subHeading.map((sub, i) => (
                    <p key={i}>{sub}</p>
                  ))
                ) : (
                  <p>{data.productPage[slug].subHeading}</p>
                )}
              </div>
            ) : (
              <p
                className="text-gray-300 text-base md:text-xl font-medium max-w-2xl mx-auto leading-relaxed px-6"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                Transforming spaces with precision-engineered{" "}
                {data.productPage[slug]?.heading?.toLowerCase()} tailored for
                brand excellence.
              </p>
            )}

            {/* Action Buttons */}
            <div
              className="pt-8 flex flex-wrap justify-center gap-4"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              <ScrollLink
                to="gallerySection"
                smooth={true}
                className="px-10 py-5 bg-[#ED1D26] text-white font-extrabold rounded-full hover:bg-white hover:text-black transition-all shadow-2xl hover:shadow-red-500/40 uppercase tracking-widest text-xs cursor-pointer"
              >
                View Portfolio
              </ScrollLink>
              <ScrollLink
                to="consultationSection"
                smooth={true}
                className="px-10 py-5 bg-white/10 backdrop-blur-xl text-white border border-white/20 font-extrabold rounded-full hover:bg-white hover:text-black transition-all uppercase tracking-widest text-xs cursor-pointer"
              >
                Get Quote
              </ScrollLink>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce">
          <div className="w-8 h-12 rounded-full border-2 border-white/30 flex items-start justify-center p-1">
            <div className="w-1.5 h-3 bg-[#ED1D26] rounded-full"></div>
          </div>
        </div>
      </section>
      {/* Cinematic Hero End */}

      <div className="max-w-[85vw] mx-auto py-20 px-4 md:px-0">
        {/* Elite Intro Card */}
        <div className="relative mb-20 group  p-10 md:p-12" data-aos="fade-up">
          <div className="absolute -inset-4 bg-gradient-to-r from-[#ED1D26]/5 to-transparent rounded-[40px] -z-10 group-hover:from-[#ED1D26]/10 transition-all duration-700"></div>
          {data.productPage[slug]?.introHeading && (
            <h2 className="text-2xl md:text-4xl font-black text-gray-900 mb-2 uppercase tracking-tighter">
              {data.productPage[slug]?.introHeading}
            </h2>
          )}
          {data.productPage[slug]?.introSubheading && (
            <p className="text-xl md:text-2xl font-bold text-[#ED1D26] mb-6 uppercase tracking-tight">
              {data.productPage[slug]?.introSubheading}
            </p>
          )}
          <p className="text-lg md:text-xl font-semibold text-gray-800 text-justify leading-relaxed">
            {data.productPage[slug]?.para1}
          </p>
        </div>

        {/* Consultation Section - Premium Wrap */}
        <Element
          name="consultationSection"
          className="py-12 md:py-24 scroll-mt-24"
        >
          <div className="relative bg-white rounded-[40px] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] border border-gray-100">
            <div className="absolute inset-0 overflow-hidden rounded-[40px]">
              <div className="absolute top-0 right-0 w-full lg:w-1/2 h-full bg-[#ED1D26]/5 -skew-x-12 translate-x-1/3"></div>
            </div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 md:gap-16 p-6 md:p-16 items-start">
              {/* Left Info Section */}
              <div className="space-y-10">
                <div className="space-y-4">

                  <h3 className="text-3xl md:text-3xl font-black text-gray-900 leading-tight uppercase tracking-tighter">
                    {data.productPage[slug]?.consultationObj?.heading}
                  </h3>
                  {data.productPage[slug]?.consultationObj?.subHeading && (
                    <p className="text-lg md:text-xl font-bold text-gray-500">
                      {data.productPage[slug]?.consultationObj?.subHeading}
                    </p>
                  )}
                  {data.productPage[slug]?.consultationObj?.bodyIntro && (
                    <p className="text-base text-gray-600 font-semibold leading-relaxed">
                      {data.productPage[slug]?.consultationObj?.bodyIntro}
                    </p>
                  )}
                </div>

                <div className="space-y-6">
                  {data.productPage[slug]?.consultationObj?.bulletList.map(
                    (item, index) => (
                      <div
                        key={index}
                        className="flex gap-5 group/item items-start"
                        data-aos="fade-right"
                        data-aos-delay={index * 100}
                      >
                        <div className="flex-shrink-0 w-10 h-10 rounded-2xl bg-gray-50 flex items-center justify-center group-hover/item:bg-[#ED1D26] transition-all duration-500 group-hover/item:shadow-lg group-hover/item:shadow-[#ED1D26]/20 mt-1">
                          <CheckCircle2
                            className="w-5 h-5 text-[#ED1D26] group-hover/item:text-white transition-colors duration-300"
                            strokeWidth={2.5}
                          />
                        </div>
                        <div className="text-base text-gray-700 leading-tight group-hover/item:text-black transition-colors">
                          {typeof item === "object" ? (
                            <>
                              <span className="block font-bold text-gray-900 mb-1">
                                {item.label}
                              </span>
                              <span>{item.value}</span>
                            </>
                          ) : (
                            item
                          )}
                        </div>
                      </div>
                    ),
                  )}
                </div>

                {/* <div className="bg-gray-900 p-6 md:p-8 rounded-3xl relative overflow-hidden group">
                  <Quote className="absolute -right-4 -bottom-4 w-20 h-20 md:w-24 md:h-24 text-white/5 group-hover:scale-110 transition-transform duration-700" />
                  <p className="text-white text-base md:text-lg font-bold leading-relaxed relative z-10">
                    "Elevate your brand with Canada's finest signage engineers.
                    We bring your vision to life with zero compromise on
                    quality."
                  </p>
                </div> */}
              </div>

              {/* Right Form Section */}
              <div className="relative w-full lg:sticky lg:top-24 self-start">
                <div className="absolute -inset-6 bg-gradient-to-r from-[#ED1D26] to-[#0283CB] blur-3xl opacity-10"></div>
                <div className="relative bg-white rounded-3xl overflow-hidden">
                  <ConsultationForm />
                </div>
              </div>
            </div>
          </div>
        </Element>

            {/* Section 4 - Industries Served */}
        {data.productPage[slug]?.industriesObj && (
          <section className="py-20 border-t border-gray-100" data-aos="fade-up">
            <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_2fr] gap-12 items-start">
              <div>
                <h4 className="text-[#ED1D26] font-black uppercase tracking-[0.4em] text-[10px] md:text-xs mb-3">
                  Tailored Solutions
                </h4>
                <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tighter uppercase mb-6 leading-[0.95]">
                  {data.productPage[slug].industriesObj.heading.split(" ").slice(0, -1).join(" ")}{" "}
                  <span className="text-[#ED1D26]">{data.productPage[slug].industriesObj.heading.split(" ").slice(-1)}</span>
                </h2>
                <p className="text-gray-600 font-medium text-lg leading-relaxed">
                  {data.productPage[slug].industriesObj.desc}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {data.productPage[slug].industriesObj.industries.map((ind, idx) => {
                  const IconComp = iconMap[ind.icon] || Building2;
                  return (
                    <div
                      key={idx}
                      className="bg-white p-6 rounded-3xl border border-gray-100 shadow-[0_10px_30px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_45px_rgba(0,0,0,0.05)] hover:border-red-100 transition-all duration-500 group flex flex-col items-center text-center justify-between min-h-[160px]"
                    >
                      <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-[#ED1D26] group-hover:scale-110 transition-all duration-500">
                        <IconComp className="w-6 h-6 text-[#ED1D26] group-hover:text-white transition-colors duration-300" />
                      </div>
                      <h3 className="text-sm font-black text-gray-900 uppercase tracking-tight leading-tight">
                        {ind.name}
                      </h3>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* Section 5 - How It Works */}
        {data.productPage[slug]?.processObj && (
          <section className="py-20 border-t border-gray-100" data-aos="fade-up">
            <div className="text-center mb-16">
              <h4 className="text-[#ED1D26] font-black uppercase tracking-[0.4em] text-[10px] md:text-xs mb-3">
                Seamless Execution
              </h4>
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tighter uppercase">
                {data.productPage[slug].processObj.heading.split(" ").slice(0, -2).join(" ")}{" "}
                <span className="text-gray-400">
                  {data.productPage[slug].processObj.heading.split(" ").slice(-2, -1)}
                </span>{" "}
                <span className="text-[#ED1D26]">
                  {data.productPage[slug].processObj.heading.split(" ").slice(-1)}
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
              {data.productPage[slug].processObj.steps.map((step, idx) => (
                <div
                  key={idx}
                  className="bg-gradient-to-br from-white to-gray-50/50 p-8 rounded-[40px] border border-gray-200/40 shadow-[0_15px_40px_rgba(0,0,0,0.01)] hover:shadow-[0_25px_50px_rgba(0,0,0,0.04)] hover:-translate-y-1 transition-all duration-500 relative group overflow-hidden"
                >
                  {/* Step Number Background Watermark */}
                  <div className="absolute -right-4 -bottom-6 text-9xl font-black text-gray-100 select-none group-hover:text-red-50/70 transition-colors duration-500 font-grotesk pointer-events-none">
                    {step.number}
                  </div>

                  <div className="relative z-10 flex flex-col justify-between h-full">
                    <div>
                      {/* Step Badge */}
                      <span className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-red-50 text-[#ED1D26] font-black text-sm mb-6 group-hover:bg-[#ED1D26] group-hover:text-white transition-colors duration-500">
                        {step.number}
                      </span>
                      <h3 className="text-xl font-black text-gray-900 uppercase tracking-tight mb-4">
                        {step.title}
                      </h3>
                      <p className="text-gray-600 font-semibold leading-relaxed text-base">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        <Element name="gallerySection" className="py-24 scroll-mt-24">
          <div
            className="flex flex-col md:flex-row items-baseline justify-between gap-4 mb-16"
            data-aos="fade-up"
          >
            <div>
              <h4 className="text-[#ED1D26] font-black uppercase tracking-[0.4em] text-[10px] md:text-xs mb-3">
                Craftsmanship Showcase
              </h4>
              <h2 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tighter uppercase">
                Portfolio <span className="text-gray-300">Gallery</span>
              </h2>
            </div>
            <div className="h-[2px] flex-grow bg-gray-100 mx-8 hidden lg:block"></div>
            <p className="text-gray-500 font-bold text-sm uppercase tracking-widest">
              Built to Last · Inspired by You
            </p>
          </div>

          <PhotoProvider>
            {galleryImages.length > 0 ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {currentImages.map((img, index) => (
                    <PhotoView key={index} src={img.src}>
                      <div
                        className="overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-700 cursor-zoom-in rounded-[40px] group relative bg-gray-100 aspect-square"
                        data-aos={aosAnimations[index % aosAnimations.length]}
                        data-aos-delay={(index % 4) * 100}
                      >
                        <img
                          src={img.src}
                          alt={img.alt || `Gallery Image ${indexOfFirstImage + index + 1}`}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                        />
                        {/* Premium Glass Hover Overlay */}
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-500 backdrop-blur-[2px] flex items-center justify-center">
                          <div className="bg-white/20 backdrop-blur-md border border-white/30 px-6 py-3 rounded-full flex items-center gap-3 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 shadow-xl">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="20"
                              height="20"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="white"
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <circle cx="11" cy="11" r="8"></circle>
                              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                              <line x1="11" y1="8" x2="11" y2="14"></line>
                              <line x1="8" y1="11" x2="14" y2="11"></line>
                            </svg>
                            <span className="text-white font-black uppercase tracking-tighter text-sm">
                              Expand
                            </span>
                          </div>
                        </div>
                      </div>
                    </PhotoView>
                  ))}
                </div>

                {/* Premium Product Gallery Pagination */}
                {totalPages > 1 && (
                  <div
                    className="mt-16 flex justify-center items-center gap-4"
                    data-aos="fade-up"
                  >
                    <button
                      onClick={() => setGalleryPage((prev) => Math.max(prev - 1, 1))}
                      disabled={galleryPage === 1}
                      className="px-5 py-2.5 rounded-full flex items-center justify-center border border-gray-200 text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 active:scale-95 transition-all font-black uppercase tracking-widest text-xs select-none shadow-sm cursor-pointer"
                    >
                      Previous
                    </button>

                    <div className="flex items-center gap-2">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                        (number) => (
                          <button
                            key={number}
                            onClick={() => setGalleryPage(number)}
                            className={`w-10 h-10 rounded-full flex items-center justify-center font-black transition-all cursor-pointer ${
                              galleryPage === number
                                ? "bg-[#ED1D26] text-white shadow-md shadow-red-500/30"
                                : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-100"
                            }`}
                          >
                            {number}
                          </button>
                        ),
                      )}
                    </div>

                    <button
                      onClick={() => setGalleryPage((prev) => Math.min(prev + 1, totalPages))}
                      disabled={galleryPage === totalPages}
                      className="px-5 py-2.5 rounded-full flex items-center justify-center border border-gray-200 text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 active:scale-95 transition-all font-black uppercase tracking-widest text-xs select-none shadow-sm cursor-pointer"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-10 text-gray-500">
                <p>No gallery images available for this product.</p>
              </div>
            )}
          </PhotoProvider>
        </Element>

        {/* {data.productPage[slug]?.subCategories && (
          <div className="py-24">
            <div className="text-center mb-16" data-aos="fade-up">
              <h4 className="text-[#ED1D26] font-black uppercase tracking-[0.4em] text-xs mb-4">
                Our Solutions
              </h4>
              <h2 className="text-4xl md:text-6xl font-black text-gray-900 leading-[0.9] tracking-tighter uppercase">
                Explore <span className="text-gray-300">Options</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {data.productPage[slug].subCategories.map((cat, idx) => (
                <div
                  key={idx}
                  className="bg-white p-8 rounded-[30px] border border-gray-100 hover:shadow-xl transition-all duration-500 group"
                  data-aos="fade-up"
                  data-aos-delay={idx * 100}
                >
                  <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#ED1D26] transition-colors duration-500">
                    <ChevronRight className="w-6 h-6 text-[#ED1D26] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-black text-gray-900 mb-3 uppercase tracking-tight">
                    {cat.title}
                  </h3>
                  <p className="text-gray-500 font-medium leading-relaxed">
                    {cat.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )} */}

        {/* Elite FAQ Section */}
        <section className="py-24 border-t border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-16">
            <div data-aos="fade-right">
              <h4 className="text-[#ED1D26] font-black uppercase tracking-[0.4em] text-xs mb-4">
                Got Questions?
              </h4>
              <h2 className="text-5xl md:text-6xl font-black text-gray-900 leading-[0.9] tracking-tighter uppercase mb-6">
                {data.productPage[slug]?.faqHeading || (
                  <>
                    Frequently <br />
                    <span className="text-gray-300">Ask Questions</span>
                  </>
                )}
              </h2>
              <p className="text-gray-500 font-bold text-lg leading-relaxed">
                {data.productPage[slug]?.faqSubheading ||
                  "Everything you need to know about our premium signage process and delivery."}
              </p>
            </div>

            <div className="space-y-2" data-aos="fade-left">
              {(data.productPage[slug]?.consultationObj?.faqs || faqs).map(
                (faq, index) => (
                  <FAQItem
                    key={index}
                    faq={faq}
                    isOpen={openFaqIndex === index}
                    toggle={() =>
                      setOpenFaqIndex(openFaqIndex === index ? null : index)
                    }
                  />
                ),
              )}
            </div>
          </div>
        </section>

        {(data.productPage[slug]?.closingParagraph || data.productPage[slug]?.para5) && (
          <div
            className="bg-gray-50 p-12 md:p-20 rounded-[50px] text-center mb-12"
            data-aos="zoom-in"
          >
            <h3 
              className="text-2xl md:text-3xl lg:text-4xl font-black text-gray-900 mb-6 uppercase tracking-tighter"
              dangerouslySetInnerHTML={{ 
                __html: data.productPage[slug]?.closingH2Heading || `Legacy of <span class="text-[#ED1D26]">Excellence</span>` 
              }}
            />
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-5xl mx-auto font-medium whitespace-pre-line text-center">
              {renderTextWithLinks(data.productPage[slug]?.closingParagraph || data.productPage[slug]?.para5)}
            </p>
            <Link href="/contact">
              <button className="mt-8 px-8 py-4 bg-[#ED1D26] text-white rounded-full font-bold text-lg hover:bg-red-600 transition-all duration-300">
                Get a Free Quote
              </button>
            </Link>
          </div>
        )}
      </div>

      {/* <ProductsFooter /> */}

      <CityFooter />
    </div>
  );
};

export async function getStaticPaths() {
  const paths = Object.keys(data.productPage).map((slug) => ({
    params: { slug },
  }));

  return {
    paths,
    fallback: "blocking",
  };
}

export async function getStaticProps({ params }) {
  const slug = params?.slug;
  const productData = data.productPage[slug] || null;

  if (!productData) {
    return {
      notFound: true,
    };
  }

  const slugToFolder = {
    vehiclewraps: "vehicle-wraps",
    channelletters: "channel-sales",
    printmedia: "printing",
    pylonsigns: "pylon",
    indoorsigns: "indoor",
    outdoorsigns: "outdoor",
    otherproducts: "other",
  };

  const folderName = slugToFolder[slug];
  let galleryImages = [];

  if (Array.isArray(productData.galleryImages) && productData.galleryImages.length > 0) {
    galleryImages = productData.galleryImages;
  } else if (folderName) {
    const directoryPath = path.join(
      process.cwd(),
      "public",
      "gallery",
      "services",
      folderName
    );
    try {
      if (fs.existsSync(directoryPath)) {
        const files = fs.readdirSync(directoryPath);
        const imageFiles = files.filter((file) =>
          /\.(jpg|jpeg|png|gif|webp)$/i.test(file)
        );
        const preferredByBase = new Map();
        for (const file of imageFiles) {
          const base = file.replace(/\.(jpg|jpeg|png|gif|webp)$/i, "");
          const existing = preferredByBase.get(base);
          if (!existing || /\.webp$/i.test(file)) {
            preferredByBase.set(base, file);
          }
        }
        galleryImages = Array.from(preferredByBase.values()).map((file) => ({
          src: `/gallery/services/${folderName}/${file}`,
        }));
      }
    } catch (err) {
      console.error(`Error reading gallery directory for ${folderName}:`, err);
    }
  }

  return {
    props: {
      slug,
      productData,
      initialGalleryImages: galleryImages,
    },
    revalidate: 3600,
  };
}

export default ProductPage;
