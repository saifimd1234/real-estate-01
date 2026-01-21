"use client";

import Link from "next/link";
import { ScrollTriggerAnimation } from "@/components/animations/ScrollTrigger";

const footerLinks = {
  home: [
    { label: "Hero Section", href: "/#hero" },
    { label: "Features", href: "/#features" },
    { label: "Properties", href: "/#properties" },
    { label: "Testimonials", href: "/#testimonials" },
    { label: "FAQ's", href: "/#faq" },
  ],
  about: [
    { label: "Our Story", href: "/about#story" },
    { label: "Our Works", href: "/about#works" },
    { label: "How It Works", href: "/about#how-it-works" },
    { label: "Our Team", href: "/about#team" },
    { label: "Our Clients", href: "/about#clients" },
  ],
  properties: [
    { label: "Portfolio", href: "/properties#portfolio" },
    { label: "Categories", href: "/properties#categories" },
  ],
  services: [
    { label: "Valuation Mastery", href: "/services#valuation" },
    { label: "Strategic Marketing", href: "/services#marketing" },
    { label: "Negotiation Wizardry", href: "/services#negotiation" },
    { label: "Closing Success", href: "/services#closing" },
    { label: "Property Management", href: "/services#management" },
  ],
  contact: [
    { label: "Contact Form", href: "/contact#form" },
    { label: "Our Offices", href: "/contact#offices" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-grey-08">
      {/* CTA Section */}
      <div className="relative border-b border-grey-15 bg-grey-08 px-[162px] py-[100px] flex items-center gap-[250px] overflow-hidden">
        <div className="absolute right-0 top-[36px] w-[725px] h-[394px] opacity-10">
          <div className="w-full h-full bg-gradient-to-br from-purple-60/20 to-transparent"></div>
        </div>
        <div className="absolute left-[-20px] top-[59px] w-[566px] h-[308px] opacity-10">
          <div className="w-full h-full bg-gradient-to-br from-purple-60/20 to-transparent"></div>
        </div>

        <ScrollTriggerAnimation animation="fadeUp" className="flex-1">
          <div className="flex flex-col gap-[14px]">
            <h2 className="text-white text-[48px] font-semibold leading-[1.5]">
              Start Your Real Estate Journey Today
            </h2>
            <p className="text-grey-60 text-lg font-medium leading-[1.5] max-w-[600px]">
              Your dream property is just a click away. Whether you&apos;re looking for a new home, a strategic investment, or expert real estate advice, Estatein is here to assist you every step of the way. Take the first step towards your real estate goals and explore our available properties or get in touch with our team for personalized assistance.
            </p>
          </div>
        </ScrollTriggerAnimation>

        <ScrollTriggerAnimation animation="fadeUp">
          <Link
            href="/properties"
            className="px-6 py-[18px] bg-purple-60 rounded-[10px] text-white text-lg font-medium hover:bg-purple-75 transition-colors whitespace-nowrap flex-shrink-0"
          >
            Explore Properties
          </Link>
        </ScrollTriggerAnimation>
      </div>

      {/* Footer Content */}
      <div className="px-5 lg:px-[162px] py-10 lg:py-[100px]">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-[80px]">
          {/* Logo and Newsletter */}
          <div className="w-full lg:w-[538px] flex flex-col gap-8 lg:gap-[30px]">
            <ScrollTriggerAnimation animation="fadeUp">
              <div className="w-[120px] lg:w-[160px] h-10 lg:h-12 bg-gradient-to-r from-purple-60 to-purple-75 rounded flex items-center justify-center flex-shrink-0">
                <span className="text-white text-lg lg:text-xl font-bold">Estatein</span>
              </div>
            </ScrollTriggerAnimation>

            <ScrollTriggerAnimation animation="fadeUp" delay={0.1}>
              <div className="w-full lg:max-w-[423px] bg-grey-08 border border-grey-15 rounded-[12px] px-5 py-3 lg:px-6 lg:py-4 flex items-center gap-3">
                <svg className="w-5 h-5 text-grey-60 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <input
                  type="email"
                  placeholder="Enter Your Email"
                  className="flex-1 bg-transparent text-white text-sm lg:text-base font-medium placeholder:text-grey-60 outline-none min-w-0"
                />
                <button aria-label="Subscribe" className="w-8 h-8 lg:w-10 lg:h-10 flex items-center justify-center bg-purple-60 rounded-full text-white hover:bg-purple-75 transition-colors flex-shrink-0">
                  <svg className="w-4 h-4 lg:w-5 lg:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </div>
            </ScrollTriggerAnimation>
          </div>

          {/* Footer Links */}
          <div className="flex-1 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-10">
            {Object.entries(footerLinks).map(([section, links], sectionIndex) => (
              <ScrollTriggerAnimation
                key={section}
                animation="fadeUp"
                delay={sectionIndex * 0.1}
                className="flex flex-col gap-4 lg:gap-6"
              >
                <h3 className="text-grey-60 text-base lg:text-lg font-medium leading-[1.2] capitalize">{section === "home" ? "Home" : section.replace(/([A-Z])/g, " $1").trim()}</h3>
                <div className="flex flex-col gap-2 lg:gap-4">
                  {links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="text-white text-sm lg:text-sm font-medium leading-[1.2] hover:text-purple-60 transition-colors whitespace-nowrap"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </ScrollTriggerAnimation>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="bg-grey-10 px-5 lg:px-[162px] py-6 lg:py-4 flex flex-col lg:flex-row items-center justify-between gap-4">
        <ScrollTriggerAnimation animation="fadeIn">
          <div className="flex flex-col lg:flex-row items-center gap-4 lg:gap-[38px]">
            <p className="text-white text-sm lg:text-lg font-medium leading-[1.333]">@2023 Estatein. All Rights Reserved.</p>
            <Link href="/terms" className="text-white text-sm lg:text-lg font-medium leading-[1.333] hover:text-purple-60 transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </ScrollTriggerAnimation>

        <ScrollTriggerAnimation animation="fadeIn" delay={0.2} className="flex justify-center text-center lg:text-left">
          <div className="flex items-center gap-3 py-2.5">
            {["facebook", "twitter", "linkedin", "instagram"].map((social) => (
              <a
                key={social}
                href={`#${social}`}
                className="w-10 h-10 lg:w-6 lg:h-6 bg-grey-08 lg:bg-transparent rounded-full flex items-center justify-center text-grey-60 hover:text-purple-60 transition-colors flex-shrink-0"
                aria-label={social}
              >
                <svg className="w-5 h-5 lg:w-full lg:h-full" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z" />
                </svg>
              </a>
            ))}
          </div>
        </ScrollTriggerAnimation>
      </div>
    </footer>

  );
}
