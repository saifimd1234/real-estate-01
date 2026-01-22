"use client";

import { ScrollTriggerAnimation } from "@/components/animations/ScrollTrigger";
import Link from "next/link";
import Image from "next/image";

export function CTA() {
  return (
    <section className="py-10 lg:py-20 px-5 lg:px-[162px] overflow-hidden">
      <div className="max-w-[1596px] mx-auto w-full">
        <ScrollTriggerAnimation animation="fadeUp" className="bg-grey-08 border border-grey-15 rounded-[12px] p-8 md:p-10 lg:p-[80px] flex flex-col lg:flex-row lg:items-center justify-between gap-8 lg:gap-[100px] relative overflow-hidden w-full text-center lg:text-left">
          {/* Background Decorations */}
          <div className="absolute right-0 top-0 w-full h-full opacity-10 lg:opacity-10 pointer-events-none">
            <Image src="/images/cta-bg-1.svg" alt="" fill className="object-cover" />
          </div>

          {/* Content */}
          <div className="flex-1 flex flex-col items-center lg:items-start gap-4 lg:gap-[14px] relative z-10">
            <h2 className="text-white text-[28px] lg:text-[48px] font-semibold leading-[1.2]">
              Start Your Real Estate Journey Today
            </h2>
            <p className="text-grey-60 text-sm lg:text-lg font-medium leading-[1.5] max-w-[800px]">
              Your dream property is just a click away. Whether you&apos;re looking for a new home, a strategic investment, or expert real estate advice, Estatein is here to assist you every step of the way. Take the first step towards your real estate goals and explore our available properties or get in touch with our team for personalized assistance.
            </p>
          </div>

          <Link
            href="/properties"
            className="w-full lg:w-fit px-6 py-[18px] bg-purple-60 rounded-[10px] text-white text-base lg:text-lg font-medium hover:bg-purple-75 transition-colors whitespace-nowrap relative z-10 flex-shrink-0 text-center"
          >
            Explore Properties
          </Link>
        </ScrollTriggerAnimation>
      </div>
    </section>
  );
}
