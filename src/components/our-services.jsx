import { useEffect, useState } from "react";
import Link from "next/link";
const OurServices = ({ items }) => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const portfolioItems = [
    {
      imgSrc: "/citypage/services/indoor-new.webp",
      category: "INDOOR SIGNS",
      title: "We make sure your message meets the masses.",
      link: "/products/indoorsigns",
    },
    {
      imgSrc: "/citypage/services/outdoor.webp",
      category: "OUTDOOR SIGNS",
      title: "We make sure your message meets the masses.",
      link: "/products/outdoorsigns",
    },
    {
      imgSrc: "/citypage/services/vehicle-new.webp",
      category: "VEHICLE WRAPS",
      title: "Transform your vehicle with Jassal Signs!",
      link: "/products/vehiclewraps",
    },
    {
      imgSrc: "/citypage/services/channel-letters.webp",
      category: "CHANNEL LETTERS",
      title: "Shine bright with custom Channel Letters by Jassal Signs",
      link: "/products/channelletters",
    },

    {
      imgSrc: "/citypage/services/pylon-new.webp",
      category: "PYLON SIGNS",
      title: "Stand tall with impactful Pylon Signs by Jassal Signs",
      link: "/products/pylonsigns",
    },
    {
      imgSrc: "/citypage/services/printmedia.jpg",
      category: "PRINT SERVICES",
      title: "Bold, Bright & Persuasive Print Materials That Stand Out.",
      link: "/products/printmedia",
    },
    {
      imgSrc: "/citypage/services/other-products-new.webp",
      category: "OTHER PRODUCTS & SPECIALIZED SIGNAGE",
      title:
        "Beyond the standard custom-fabricated brand assets and regulatory tools.",
      link: "/products/otherproducts",
    },
  ];

  const displayItems = items || portfolioItems;

  return (
    <section className="bg-white">
      <div className="space-y-2 md:space-y-3 px-4 md:px-8 pb-2 md:pb-3">
        {displayItems.map((item, index) => (
          <Link
            href={item.link}
            className="overflow-hidden group block rounded-2xl md:rounded-[32px] shadow-sm hover:shadow-lg transition-all duration-500"
            id={item.link}
            key={index}
          >
            <div
              className="md:h-[280px] h-[180px] relative w-full bg-no-repeat bg-cover bg-center md:grayscale group-hover:grayscale-0 group-hover:scale-[1.1] transition-all duration-1000"
              style={{ backgroundImage: `url(${item.imgSrc})` }}
            >
              {/* Black overlay */}
              <div className="absolute inset-0 bg-black/60  group-hover:opacity-100 transition-opacity duration-500 z-10"></div>

              {/* Text content */}
              <div className={`absolute w-full top-0 left-0 h-full flex justify-center items-center flex-col z-20 ${items ? "px-6 text-center" : ""}`}>
                <h3 className={`${items ? "md:text-4xl text-2xl text-center mb-2" : "md:text-5xl text-3xl text-center md:text-left"} text-white font-extrabold`}>
                  {item.category}
                </h3>
                <p className={`${items ? "md:text-xl text-sm sm:text-base text-center max-w-3xl" : "md:text-xl text-lg text-center md:text-left"} text-white`}>
                  {item.title}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default OurServices;
