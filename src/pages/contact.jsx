import React from "react";
import CityNavbar from "@/components/navbar/CityNavbar";
import ContactUs from "@/components/ContactUs";
import CityFooter from "@/components/CityFooter";
import SeoHead from "@/components/SeoHead";

const ContactPage = () => {
  return (
    <>
      <SeoHead
        title="Contact Jassal Signs | Sign Company Edmonton"
        description="Contact Jassal Signs in Edmonton for custom signs, vehicle wraps and commercial printing. Call (780) 437-7790 or visit 9888 47 Ave NW."
        path="/contact"
      />
      <CityNavbar />
      <h1 className="sr-only">Contact Jassal Signs - Edmonton Storefront Signage & Printing</h1>
      <div className="pt-24 bg-white min-h-screen">
        <ContactUs />
      </div>
      <CityFooter />
    </>
  );
};

export default ContactPage;
