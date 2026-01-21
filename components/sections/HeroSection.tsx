"use client";

import { ScrollTriggerAnimation } from "@/components/animations/ScrollTrigger";
import { TextAnimation } from "@/components/animations/TextAnimation";
import Link from "next/link";
import Image from "next/image";

export function HeroSection() {
  return (
    <section className="relative bg-grey-08 min-h-screen flex flex-col items-center pb-20 overflow-hidden">
      <div className="w-full max-w-[1920px] mx-auto">
        <div className="flex flex-col-reverse lg:flex-row items-stretch">
          {/* Left Content */}
          <div className="flex-1 flex flex-col justify-center gap-[30px] lg:gap-[40px] px-5 lg:pl-[162px] lg:pr-[60px] py-10 lg:py-0">
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-4 max-w-[800px] mx-auto lg:mx-0">
              <TextAnimation delay={0.2}>
                <h1 className="text-white text-[28px] md:text-[40px] lg:text-[48px] font-semibold leading-[1.2]">
                  Discover Your Dream Property with Estatein
                </h1>
              </TextAnimation>

              <TextAnimation delay={0.3}>
                <p className="text-grey-60 text-sm lg:text-lg font-medium leading-[1.5] max-w-[600px]">
                  Your journey to finding the perfect property begins here. Explore our listings to find the home that matches your dreams.
                </p>
              </TextAnimation>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-4 mt-6 w-full lg:w-fit">
                <TextAnimation delay={0.5} className="w-full sm:w-fit">
                  <Link
                    href="/about"
                    className="block text-center px-5 py-3.5 border border-grey-15 rounded-[10px] text-white text-base lg:text-lg font-medium hover:bg-grey-10 transition-colors whitespace-nowrap"
                  >
                    Learn More
                  </Link>
                </TextAnimation>
                <TextAnimation delay={0.6} className="w-full sm:w-fit">
                  <Link
                    href="/properties"
                    className="block text-center px-5 py-3.5 bg-purple-60 rounded-[10px] text-white text-base lg:text-lg font-medium hover:bg-purple-75 transition-colors whitespace-nowrap"
                  >
                    Browse Properties
                  </Link>
                </TextAnimation>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 mt-8 w-full">
                {[
                  { number: "200+", label: "Happy Customers" },
                  { number: "10k+", label: "Properties For Clients" },
                  { number: "16+", label: "Years of Experience" },
                ].map((stat, index) => (
                  <TextAnimation key={stat.label} delay={0.7 + index * 0.1} className={index === 2 ? "col-span-2 md:col-span-1" : ""}>
                    <div className="border border-grey-15 rounded-[10px] p-4 lg:p-6 bg-grey-10 lg:bg-transparent">
                      <h3 className="text-white text-xl lg:text-[32px] font-bold leading-[1.2]">{stat.number}</h3>
                      <p className="text-grey-60 text-xs lg:text-base font-medium leading-[1.2]">{stat.label}</p>
                    </div>
                  </TextAnimation>
                ))}
              </div>
            </div>
          </div>

          {/* Right Image/Placeholder */}
          <div className="flex-1 bg-grey-10 lg:border-l border-grey-15 h-[300px] md:h-[500px] lg:h-[814px] flex items-center justify-center relative overflow-hidden">
            <Image
              src="/images/hero-image.png"
              alt="Hero"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="relative mt-10 lg:mt-20 px-5 w-full">
        <div className="max-w-[1920px] mx-auto">
          <ScrollTriggerAnimation animation="fadeUp" className="bg-grey-08 border border-grey-15 rounded-[12px] p-3 lg:p-5 shadow-[0_0_0_10px_rgba(25,25,25,1)] lg:shadow-none">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-5 w-full">
              {[
                {
                  title: "Find Your Dream Home",
                  icon: (
                    <svg className="w-5 h-5 lg:w-6 lg:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                  )
                },
                {
                  title: "Unlock Property Value",
                  icon: (
                    <svg className="w-5 h-5 lg:w-6 lg:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  )
                },
                {
                  title: "Property Management",
                  icon: (
                    <svg className="w-5 h-5 lg:w-6 lg:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )
                },
                {
                  title: "Smart Investments",
                  icon: (
                    <svg className="w-5 h-5 lg:w-6 lg:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  )
                },
              ].map((feature, index) => (
                <ScrollTriggerAnimation
                  key={feature.title}
                  animation="scale"
                  delay={index * 0.1}
                  className="bg-grey-10 border border-grey-15 rounded-[12px] p-4 lg:p-[40px] flex flex-col items-center gap-3 lg:gap-5 relative"
                >
                  <div className="absolute top-3 right-3 lg:top-8 lg:right-8">
                    <svg className="w-4 h-4 text-grey-30" viewBox="0 0 16 16" fill="none">
                      <path d="M4 12L12 4M12 4H6M12 4V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className="w-[48px] h-[48px] lg:w-[60px] lg:h-[60px] rounded-full bg-gradient-to-br from-purple-60/20 to-purple-75/20 border border-purple-60/30 flex items-center justify-center text-purple-75 flex-shrink-0">
                    {feature.icon}
                  </div>
                  <h3 className="text-white text-sm lg:text-xl font-semibold text-center leading-[1.5]">
                    {feature.title}
                  </h3>
                </ScrollTriggerAnimation>
              ))}
            </div>
          </ScrollTriggerAnimation>
        </div>
      </div>
    </section>
  );
}
