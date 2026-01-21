"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { TextAnimation } from "@/components/animations/TextAnimation";

export function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/properties", label: "Properties" },
    { href: "/services", label: "Services" },
  ];

  return (
    <header className="border-b border-grey-15 bg-grey-10 sticky top-0 z-50">
      {/* Banner */}
      <div className="relative border-b border-grey-15 bg-grey-10 px-5 py-[14px] flex items-center justify-center gap-[10px] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="w-full h-full bg-gradient-to-br from-purple-60/20 to-transparent"></div>
        </div>
        <TextAnimation delay={0.1}>
          <p className="text-white text-xs lg:text-sm font-normal whitespace-nowrap">✨ Discover Your Dream Property with Estatein</p>
        </TextAnimation>
        <TextAnimation delay={0.2}>
          <Link href="/about" className="text-white text-xs lg:text-sm font-normal underline hover:text-purple-60 transition-colors whitespace-nowrap">
            Learn More
          </Link>
        </TextAnimation>
      </div>

      {/* Navigation Bar */}
      <nav className="px-5 lg:px-[162px] py-4 lg:py-5 flex items-center justify-between relative bg-grey-10">
        <TextAnimation delay={0.1}>
          <Link href="/" className="flex items-center">
            <div className="w-[120px] lg:w-[160px] h-10 lg:h-12 bg-gradient-to-r from-purple-60 to-purple-75 rounded flex items-center justify-center flex-shrink-0">
              <span className="text-white text-lg lg:text-xl font-bold">Estatein</span>
            </div>
          </Link>
        </TextAnimation>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-[30px] absolute left-1/2 -translate-x-1/2">
          {navLinks.map((link, index) => {
            const isActive = pathname === link.href;
            return (
              <TextAnimation key={link.href} delay={0.1 + index * 0.1}>
                {isActive ? (
                  <Link
                    href={link.href}
                    className="px-6 py-[14px] bg-grey-08 border border-grey-15 rounded-[10px] text-white text-lg font-medium hover:bg-grey-15 transition-colors whitespace-nowrap"
                  >
                    {link.label}
                  </Link>
                ) : (
                  <Link
                    href={link.href}
                    className="text-white text-lg font-medium hover:text-purple-60 transition-colors whitespace-nowrap"
                  >
                    {link.label}
                  </Link>
                )}
              </TextAnimation>
            );
          })}
        </div>

        {/* Mobile Hamburger Menu Toggle */}
        <div className="lg:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-white p-2 focus:outline-none"
            aria-label="Toggle Menu"
          >
            {isMenuOpen ? (
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            )}
          </button>
        </div>

        {/* Desktop Contact Us Button */}
        <TextAnimation delay={0.5} className="hidden lg:block">
          <Link
            href="/contact"
            className="px-6 py-4 bg-grey-08 border border-grey-15 rounded-[10px] text-white text-lg font-medium hover:bg-grey-15 transition-colors whitespace-nowrap ml-auto"
          >
            Contact Us
          </Link>
        </TextAnimation>

        {/* Mobile Navigation Menu Drawer */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-grey-10 border-b border-grey-15 py-10 px-5 flex flex-col items-center gap-6 shadow-2xl z-[60]">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`text-2xl font-semibold transition-colors ${pathname === link.href ? 'text-purple-60' : 'text-white'}`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setIsMenuOpen(false)}
              className="mt-4 px-10 py-4 bg-purple-60 rounded-[10px] text-white text-xl font-medium w-full text-center"
            >
              Contact Us
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
