"use client";

import { useState } from "react";
import { Link } from "react-router-dom"
import { Dialog, DialogPanel } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import "./style/headComponent.css";
import Footer from "./footer.jsx";
import AboutUs from "./AboutUs.jsx";
import Product from "./Product.jsx";
import products from "./product_items.jsx";




export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <div className="mx-auto max-w-2xl min-h-[100vh] flex flex-col justify-center items-center px-4">
        <div className="text-center mb-30">
          <h1 className="text-6xl font-semibold tracking-tight text-balance bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-cyan-600">
            Empowering Industries with Reliable Chemical Solutions
          </h1>
          <p className="mt-8 text-lg font-medium text-pretty text-gray-500 sm:text-xl/8">
            Precision, purity, and performance—delivering chemical excellence
            worldwide.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <a
              href="#about-us"
              className="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              Get to know us Below ↓
            </a>
            {/* <a href="#" className="text-sm/6 font-semibold text-gray-900">
              Learn more <span aria-hidden="true">→</span>
            </a> */}
          </div>
        </div>
      </div>

      <AboutUs />

      {/* Travel Cards Section */}
      <section className="px-4 py-10">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          All Products
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-screen-xl mx-auto">
          {products.filter(item => item.tile).map((item, index) => (
            <div
              key={index}
              className="relative group flex items-end text-white h-[350px] rounded-xl overflow-hidden shadow-xl bg-black/20"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url(${item.bg})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 z-0" />
              <div
                className="relative z-10 p-4 
              translate-y-0 opacity-100 
              sm:transform sm:transition-all sm:duration-700 sm:translate-y-[60%] sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:group-hover:delay-100"
              >
                <h3 className="text-xl font-bold mb-2">{item.name}</h3>
                <p className="italic font-serif text-base">{item.description}</p>
                <Link to={item.href}>
                  <button className="mt-4 text-xs uppercase bg-black hover:bg-gray-800 px-4 py-2 rounded text-white tracking-wider focus:outline-dashed focus:outline-yellow-400">
                    {item.button}
                  </button>
                </Link>

              </div>
            </div>
          ))}
        </div>
      </section>
      
      <section className="w-full py-12 md:py-16 lg:py-20 ">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Authentic & Authorized</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              All products are sourced directly from authorized sellers and certified partners, ensuring genuine quality and full warranty support.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 md:gap-8 items-center justify-items-center">
            {/* Logo 1 */}
            <div className="flex items-center justify-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 w-full h-24 md:h-28">
              <img
                src="/certified_logos/FSSC-22000.png"
                alt="Certification Logo 1"
                className="max-w-full max-h-full object-contain opacity-70 hover:opacity-100 transition-opacity duration-300"
              />
            </div>

            {/* Logo 2 */}
            <div className="flex items-center justify-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 w-full h-24 md:h-28">
              <img
                src="/certified_logos/FSSC-logo.png"
                alt="Certification Logo 2"
                className="max-w-full max-h-full object-contain opacity-70 hover:opacity-100 transition-opacity duration-300"
              />
            </div>

            {/* Logo 3 */}
            <div className="flex items-center justify-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 w-full h-24 md:h-28">
              <img
                src="/certified_logos/ISO_9001-2015.png"
                alt="Certification Logo 3"
                className="max-w-full max-h-full object-contain opacity-70 hover:opacity-100 transition-opacity duration-300"
              />
            </div>

            {/* Logo 4 */}
            <div className="flex items-center justify-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 w-full h-24 md:h-28">
              <img
                src="/certified_logos/halal-certification-services.png"
                alt="Certification Logo 4"
                className="max-w-full max-h-full object-contain opacity-70 hover:opacity-100 transition-opacity duration-300"
              />
            </div>

            {/* Logo 5 */}
            <div className="flex items-center justify-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 w-full h-24 md:h-28">
              <img
                src="/certified_logos/kosher-certification.jpg"
                alt="Certification Logo 4"
                className="max-w-full max-h-full object-contain opacity-70 hover:opacity-100 transition-opacity duration-300"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
