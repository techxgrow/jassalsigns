export function getCityServiceCards(cityName) {
  return [
    {
      imgSrc: "/citypage/services/Channel.webp",
      category: `Channel Letters in ${cityName}`,
      title: `Front-lit, halo-lit and dual-lit LED channel letters, built in our Edmonton shop and installed on your ${cityName} storefront or building.`,
      link: "/products/channelletters",
    },
    {
      imgSrc: "/gallery/services/outdoor/outdoor2.webp",
      category: `Storefront Signs in ${cityName}`,
      title: "Lightboxes, dimensional letters and fascia signs designed to your landlord's sign criteria.",
      link: "/products/storefrontsigns",
    },
    {
      imgSrc: "/citypage/services/pylon-new.webp",
      category: `Pylon & Monument Signs in ${cityName}`,
      title: "Freestanding pylon, multi-tenant and monument signs, from permits and engineering to foundation and install.",
      link: "/products/pylonsigns",
    },
    {
      imgSrc: "/citypage/services/vehicle-new.webp",
      category: `Vehicle Wraps & Fleet Graphics in ${cityName}`,
      title: "Full and partial wraps, fleet graphics and lettering on premium 3M wrap films.",
      link: "/products/vehiclewraps",
    },
    {
      imgSrc: "/citypage/services/outdoor.webp",
      category: `Outdoor Signs in ${cityName}`,
      title: "Building, blade, panel and directional signs made to survive Alberta weather.",
      link: "/products/outdoorsigns",
    },
    {
      imgSrc: "/citypage/services/indoor-new.webp",
      category: `Indoor Signs & Wall Graphics in ${cityName}`,
      title: "Lobby signs, acrylic and office signs, wayfinding and wall murals.",
      link: "/products/indoorsigns",
    },
    {
      imgSrc: "/gallery/services/pylon/pylon.jpeg",
      category: `LED & Digital Signs in ${cityName}`,
      title: "Digital message centres, LED lightboxes and LED retrofits for existing signs.",
      link: "/products/ledsigns",
    },
    {
      imgSrc: "/gallery/services/pylon/Jassal Signs-Pylon (11).webp",
      category: `Sign Repair in ${cityName}`,
      title: "Lighting repairs, new faces and LED retrofits for signs of any make.",
      link: "/products/signrepair",
    },
  ];
}

export const cityData = {
  EDMONTON: {
    slug: "EDMONTON",
    name: "Edmonton",
    province: "AB",
    live: false,
    role: "Headquarters",
    title: "Edmonton Signage Company | Custom Signs & Commercial Printing | Jassal Signs",
    description: "Jassal Signs is Edmonton's premier full-service signage company. We design, manufacture, and install custom storefront signs, vehicle wraps, channel letters, and pylon signs across Alberta.",
    address: "9888 47 Ave NW, Edmonton, AB T6E 5P3",
    phone: "+1 (780) 437-7790",
    mapEmbed: "https://maps.google.com/maps?q=9888+47+Ave+NW,+Edmonton,+AB+T6E+5P3&t=&z=15&ie=UTF8&iwloc=&output=embed",
    localContext: "Proudly headquartered in Edmonton on 47 Ave NW. We house our state-of-the-art design, fabrication, and large-format printing equipment in our main facility, serving local business communities near Rogers Place, West Edmonton Mall, and the entire Capital Region."
  },
  CALGARY: {
    slug: "calgary",
    name: "Calgary",
    province: "AB",
    live: true,
    isAreaPage: true,
    headerImageFolder: "calgary",
    role: "Service Area",
    title: "Sign Company Calgary, AB | Channel Letters & Signs | Jassal Signs",
    description: "Jassal Signs builds channel letters, storefront and pylon signs and vehicle wraps for Calgary businesses, made in our Alberta shop. Free quote: (780) 437-7790.",
    phone: "+1 (780) 437-7790",
    heroH1: "Sign Company in Calgary, AB",
    heroSubtitle: "Custom channel letters, storefront signs, pylon signs and vehicle wraps for Calgary businesses, designed and built in-house by Jassal Signs.",
    introHeading: "Custom Signs for Calgary Businesses",
    introBody: "Jassal Signs builds custom signs for businesses across Calgary, from illuminated channel letters on a Beltline storefront to multi-tenant pylon signs for new plazas on the city's edges. Every sign is designed and fabricated in-house at our shop at 9888 47 Ave NW in Edmonton, about three hours north on the QEII, then delivered and installed in Calgary. Working with one team from design to install means your sign is built to the same standard as the storefront signs we've made for national brands such as Booster Juice, Famoso Neapolitan Pizzeria, Freshslice Pizza, Quesada Burritos & Tacos and Great Clips. With 20+ years of signage experience across Alberta, we know what it takes to build signs that handle Calgary's chinooks, where temperatures can swing above and below freezing in a single day.",
    howWeWorkHeading: "How We Work With Calgary Businesses",
    howWeWorkBody: "Calgary projects start with your photos, measurements and brand files, or a site visit for larger jobs. We send a scaled design proof on a photo of your building, then prepare the permit drawings. Sign permits in Calgary are issued by the City of Calgary, not Edmonton, and its rules decide when a development permit is needed, so we check your sign type and location before applying. Once approved, we fabricate the sign in our shop and schedule delivery and installation in Calgary, with the electrical connection made by a certified sign technician or master electrician. We confirm the full schedule with your quote.",
    faqs: [
      {
        question: "Does Jassal Signs install signs in Calgary?",
        answer: "Yes. We design and build signs in our Edmonton shop and deliver and install them for businesses across Calgary, from single storefront signs to plaza pylons and fleet wraps.",
      },
      {
        question: "Do I need a permit for a business sign in Calgary?",
        answer: "Many signs in Calgary need a development permit from the City of Calgary, depending on the sign type, size and location; some basic signs are exempt when they meet all the rules. Illuminated signs also need an electrical permit. We check your sign against the City of Calgary rules and prepare the application for you.",
      },
      {
        question: "How do you handle quotes and site visits for Calgary projects?",
        answer: "Most Calgary quotes start from your photos, measurements and brand files. For larger jobs such as pylon signs or full building packages, we arrange a site visit. You get a scaled proof and a written quote before anything is built.",
      },
      {
        question: "Can you wrap vehicles for a Calgary business?",
        answer: "Yes. We print and install wraps and fleet graphics on premium 3M wrap films. We'll confirm how to schedule your vehicles with your quote.",
      },
      {
        question: "What kinds of signs do you make for Calgary businesses?",
        answer: "Channel letters, storefront and lightbox signs, pylon and monument signs, outdoor and indoor signs, wall graphics, LED and digital signs, vehicle wraps and sign repairs.",
      },
    ],
    closingHeading: "Your Alberta Sign Company for Calgary Projects",
    closingBody: "When Calgary businesses want signs built properly by one team from design to installation, they choose Jassal Signs. Tell us what you need, send a photo of your storefront or site, and we'll come back with a design proof and a free, itemized quote. Call (780) 437-7790 or request a quote online.",
  },
  RED_DEER: {
    slug: "red-deer",
    name: "Red Deer",
    province: "AB",
    live: true,
    isAreaPage: true,
    headerImageFolder: "edmonton",
    role: "Service Area",
    title: "Sign Company Red Deer, AB | Custom Signs & Wraps | Jassal Signs",
    description: "Custom signs for Red Deer businesses: channel letters, storefront and pylon signs and vehicle wraps, built by Jassal Signs. Free quote: (780) 437-7790.",
    phone: "+1 (780) 437-7790",
    heroH1: "Sign Company in Red Deer, AB",
    heroSubtitle: "Channel letters, storefront and pylon signs, vehicle wraps and LED signs for Red Deer businesses, designed and built in-house by Jassal Signs.",
    introHeading: "Custom Signs for Red Deer Businesses",
    introBody: "Red Deer sits halfway between Edmonton and Calgary, and its highway businesses, retail centres and industrial service companies all depend on being seen. Jassal Signs builds custom signs for Red Deer businesses, from tall pylon signs that drivers on the QEII can spot from a distance to storefront channel letters and branded fleet vehicles for service companies. We design and fabricate every sign in-house at our shop at 9888 47 Ave NW in Edmonton, about an hour and a half north, then deliver and install in Red Deer. With 20+ years of signage experience in Alberta, we build signs that stay bright and secure through central Alberta winters and summer storms.",
    howWeWorkHeading: "How We Work With Red Deer Businesses",
    howWeWorkBody: "Red Deer projects start with your photos and measurements or a site visit, followed by a scaled design proof on a photo of your property. Sign permits in Red Deer are handled by the City of Red Deer, and properties just outside the city fall under Red Deer County, so we confirm which rules apply to your site before preparing the application. We build your sign in our Edmonton shop and schedule installation in Red Deer, with electrical connections made by a certified sign technician or master electrician. Your schedule is confirmed with your quote.",
    faqs: [
      {
        question: "Does Jassal Signs serve Red Deer?",
        answer: "Yes. We design, build and install signs and vehicle wraps for businesses in Red Deer and the surrounding area, delivered from our Edmonton shop.",
      },
      {
        question: "Who issues sign permits in Red Deer?",
        answer: "Sign permits inside the city are handled by the City of Red Deer; sites outside city limits fall under Red Deer County. We check which authority applies to your property and prepare the permit application for you.",
      },
      {
        question: "Can you build pylon signs for highway businesses near Red Deer?",
        answer: "Yes. We build single and multi-tenant pylon signs designed to be seen from the highway, and manage the permits, engineering, foundation and installation.",
      },
      {
        question: "Do you make fleet graphics for Red Deer service companies?",
        answer: "Yes. We design one master layout and apply it across your trucks, vans and trailers on premium 3M wrap films, so every vehicle matches.",
      },
      {
        question: "How do I get a quote for a sign in Red Deer?",
        answer: "Send us photos of your building or site, your measurements if you have them, and your logo. We'll reply with a scaled proof and a free, itemized quote, and arrange a site visit for larger projects.",
      },
    ],
    closingHeading: "Your Sign Company for Red Deer Projects",
    closingBody: "When Red Deer businesses need signs that stand out on busy roads and hold up to central Alberta weather, they choose Jassal Signs. Send us a photo of your storefront or site for a design proof and a free, itemized quote. Call (780) 437-7790 or request a quote online.",
  },
  SURREY: {
    slug: "SURREY",
    name: "Surrey",
    province: "BC",
    live: false,
    role: "Service Area",
    title: "Edmonton Signage Company Serving Surrey, BC | Jassal Signs",
    description: "Get premium custom signage, vehicle wraps, and channel letters in Surrey, BC. Backed by our Edmonton headquarters, Jassal Signs provides professional design and installation for Surrey businesses.",
    address: "Surrey & Lower Mainland Service Area (HQ: Edmonton, AB)",
    phone: "+1 (780) 437-7790",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d166867.72898711467!2d-122.90693591942478!3d49.10825227702816!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5485d94e82df421f%3A0xa14abcb77d079d20!2sSurrey%2C%20BC!5e0!3m2!1sen!2sin!4v1775804000000!5m2!1sen!2sin",
    localContext: "We bring elite storefront signs, window graphics, and fleet vehicle wraps to the Surrey community, providing on-site measurements and installations while fabricating all signs to top-tier specifications in our main facility."
  },
  CLOVERDALE: {
    slug: "CLOVERDALE",
    name: "Cloverdale",
    province: "BC",
    live: false,
    role: "Service Area",
    title: "Edmonton Signage Company Serving Cloverdale, BC | Jassal Signs",
    description: "Custom business signage, banners, and trade show displays in Cloverdale, BC. Headquartered in Edmonton, we serve the Cloverdale community with premium visual marketing solutions.",
    address: "Cloverdale & Surrey Service Area (HQ: Edmonton, AB)",
    phone: "+1 (780) 437-7790",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d41753.86461971775!2d-122.75330366624838!3d49.11211756534594!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5485d1e4c7d0d009%3A0xc3f17c5bba3f07a0!2sCloverdale%2C%20Surrey%2C%20BC!5e0!3m2!1sen!2sin!4v1775804600000!5m2!1sen!2sin",
    localContext: "Serving local storefronts, heritage sites, and commercial spaces in Cloverdale. We combine local brand presence with the advanced, heavy-duty manufacturing capabilities of our main Edmonton production headquarters."
  },
  ABBOTSFORD: {
    slug: "ABBOTSFORD",
    name: "Abbotsford",
    province: "BC",
    live: false,
    role: "Service Area",
    title: "Edmonton Signage Company Serving Abbotsford, BC | Jassal Signs",
    description: "Premium storefront signs, fleet wraps, and high-impact custom signs in Abbotsford, BC. Backed by our main Edmonton HQ, we provide full design, permitting, and installation services.",
    address: "Abbotsford & Lower Mainland Service Area (HQ: Edmonton, AB)",
    phone: "+1 (780) 437-7790",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d83570.67262077978!2d-122.38556608552636!3d49.04944439169493!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5484340dcc20cb95%3A0x50135152a7b1b30!2sAbbotsford%2C%20BC!5e0!3m2!1sen!2sin!4v1775804700000!5m2!1sen!2sin",
    localContext: "Supporting Abbotsford's agriculture, aviation, and retail business sectors. Our team handles local site surveys and municipal signage permit filings while leveraging Edmonton-scale production efficiency."
  }
};
