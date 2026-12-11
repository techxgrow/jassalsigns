import React from "react";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import Link from "next/link";
import { Link as ScrollLink } from "react-scroll";
import BmaBadge from "./BmaBadge";
import { FACEBOOK_URL } from "@/lib/constants";

const ProductsFooter = () => {
  return (
    <footer className="bg-[#111] text-white py-10 px-6 bg-[url('/footer-bg.webp')] bg-cover bg-center">
      <div className="max-w-[85vw] mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* About / Logo */}
        <div>
          {/* Logo */}
          <img src="/logo.webp" alt="Mega Signs Logo" className="h-12 mb-4" />
          {/* About Text */}
          <p className="text-[16px] text-white leading-relaxed">
            Jassal Signs is a full-service signage company. We specialize in
            high-quality signs for businesses across various industries.
          </p>

          <div className="mt-3 flex flex-col gap-1 text-sm text-gray-300 font-medium">
            <a href="tel:+17804377790" className="hover:text-[#ED1D26] transition-colors">
              +1 (780) 437-7790
            </a>
            <a href="mailto:jrbsigns@gmail.com" className="hover:text-[#ED1D26] transition-colors">
              jrbsigns@gmail.com
            </a>
          </div>

          <div className="flex space-x-4 mt-4 text-lg">
            <a
              href={FACEBOOK_URL}
              aria-label="Facebook"
              className="hover:text-[#ED1D26] text-2xl"
            >
              <FaFacebook />
            </a>
            <a
              href="https://www.instagram.com/jassal_signs/?hl=en"
              aria-label="Instagram"
              className="hover:text-[#ED1D26] text-2xl"
            >
              <FaInstagram />
            </a>
            <a
              href="https://www.linkedin.com/company/jassalsigns/?originalSubdomain=ca"
              aria-label="aedIn"
              className="hover:text-[#ED1D26] text-2xl"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>

        {/* for mobile devices */}
        <div className="grid grid-cols-2 justify-center md:hidden">
          {/* Quick as */}
          <div>
            <h2 className="text-lg font-semibold mb-4">QUICK LINKS</h2>
            <ul className="space-y-2 text-white ">
              <li>
                <a href="/" className="hover:text-[#ED1D26] text-[16px]">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#ED1D26] text-[16px]">
                  Services
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#ED1D26] text-[16px]">
                  Blogs
                </a>
              </li>
              <li>
                <a
                  href="/gallerySection"
                  className="hover:text-[#ED1D26] text-[16px]"
                >
                  Gallery
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#ED1D26] text-[16px]">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h2 className="text-lg font-semibold mb-4 font-grotesk underline">
              British Columbia
            </h2>
            <ul className="space-y-2 text-white text-sm">
              <li>
                <Link
                  href="/citypage/SURREY"
                  className="hover:text-[#ED1D26] text-[16px]"
                >
                  Surrey
                </Link>
              </li>

              <li>
                <Link
                  href="/citypage/CLOVERDALE"
                  className="hover:text-[#ED1D26] text-[16px]"
                >
                  Cloverdale
                </Link>
              </li>
              <li>
                <Link
                  href="/citypage/ABBOTSFORD"
                  className="hover:text-[#ED1D26] text-[16px]"
                >
                  Abbotsford
                </Link>
              </li>
            </ul>
            <h2 className="text-lg font-semibold mb-2 mt-3 font-grotesk underline">
              Alberta
            </h2>
            <ul>
              <li>
                <Link
                  href="/citypage/calgary"
                  className="hover:text-[#ED1D26] text-[16px]"
                >
                  Calgary
                </Link>
              </li>
              <li>
                <Link
                  href="/citypage/EDMONTON"
                  className="hover:text-[#ED1D26] text-[16px]"
                >
                  Edmonton
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Quick as */}
        <div className="hidden md:block">
          <h2 className="text-lg font-semibold mb-4">QUICK LINKS</h2>
          <ul className="space-y-2 text-white ">
            <li>
              <a href="/" className="hover:text-[#ED1D26] text-[16px]">
                Home
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-[#ED1D26] text-[16px]">
                Services
              </a>
            </li>

            <li>
              <ScrollLink
                to="gallerySection"
                smooth
                offset={-60}
                duration={500}
                className="hover:text-[#ED1D26] text-[16px] cursor-pointer"
              >
                Gallery
              </ScrollLink>
            </li>
            <li>
              <Link
                href="/franchise"
                className="text-[16px] hover:text-[#ED1D26]"
              >
                Franchise With Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Products */}
        {/* Locations */}
        <div>
          <h2 className="text-lg font-semibold mb-4 font-grotesk underline">
            British Columbia
          </h2>
          <ul className="space-y-2 text-white text-sm">
            <li>
              <Link
                href="/citypage/SURREY"
                className="hover:text-[#ED1D26] text-[16px]"
              >
                Surrey
              </Link>
            </li>

            <li>
              <Link
                href="/citypage/CLOVERDALE"
                className="hover:text-[#ED1D26] text-[16px]"
              >
                Cloverdale
              </Link>
            </li>
            <li>
              <Link
                href="/citypage/ABBOTSFORD"
                className="hover:text-[#ED1D26] text-[16px]"
              >
                Abbotsford
              </Link>
            </li>
          </ul>
          <h2 className="text-lg font-semibold mb-2 mt-3 font-grotesk underline">
            Alberta
          </h2>
          <ul>
            <li>
              <Link
                href="/citypage/calgary"
                className="hover:text-[#ED1D26] text-[16px]"
              >
                Calgary
              </Link>
            </li>
            <li>
              <Link
                href="/citypage/EDMONTON"
                className="hover:text-[#ED1D26] text-[16px]"
              >
                Edmonton
              </Link>
            </li>
          </ul>
        </div>

        {/* Subscribe */}
        <div>
          <h2 className="text-lg font-semibold mb-4">
            SUBSCRIBE TO OUR SIGNAGE INSIGHTS
          </h2>
          <form className="space-y-3">
            <input
              type="text"
              placeholder="Name*"
              className="w-full px-4 py-2  bg-white text-black text-sm"
            />
            <input
              type="email"
              placeholder="Email*"
              className="w-full px-4 py-2  bg-white text-black text-sm"
            />
            <button
              type="submit"
              className="w-full cursor-pointer bg-[#ED1D26]  transition-all text-white py-2 px-3 font-semibold text-sm "
            >
              SUBSCRIBE NOW
            </button>
          </form>
        </div>
      </div>

      {/* Bothrefm Section */}
      <div className="border-t border-white mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-6 max-w-[85vw] mx-auto text-white text-[14px]">
        <p>2025 © Copyright, All Rights Reserved.</p>
        <BmaBadge />
      </div>
    </footer>
  );
};

export default ProductsFooter;
