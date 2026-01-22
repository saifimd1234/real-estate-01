"use client";

import { ScrollTriggerAnimation } from "@/components/animations/ScrollTrigger";
import { FAQCard } from "@/components/cards/FAQCard";
import Link from "next/link";
import Image from "next/image";

const faqs = [
  {
    id: 1,
    question: "How do I search for properties on Estatein?",
    answer: "Learn how to use our user-friendly search tools to find properties that match your criteria.",
  },
  {
    id: 2,
    question: "What documents do I need to sell my property through Estatein?",
    answer: "Find out about the necessary documentation for listing your property with us.",
  },
  {
    id: 3,
    question: "How can I contact an Estatein agent?",
    answer: "Discover the different ways you can get in touch with our experienced agents.",
  },
];

export function FAQ() {
  return (
    <section className="py-10 lg:py-20 px-5 lg:px-[162px] overflow-hidden">
      <div className="max-w-[1596px] mx-auto w-full">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 lg:gap-[200px] mb-10 lg:mb-20">
          <ScrollTriggerAnimation animation="fadeUp" className="flex-1 relative">
            <div className="absolute left-[-10px] lg:left-[-20px] top-[-30px] lg:top-[-40px] w-[50px] lg:w-[68.4px] h-[22px] lg:h-[30px] opacity-20 pointer-events-none">
              <Image src="/images/abstract-design-3.svg" alt="" width={68.4} height={30} className="w-full h-full" />
            </div>
            <h2 className="text-white text-[28px] lg:text-[48px] font-semibold leading-[1.2] lg:leading-[1.5] mb-2 lg:mb-[14px]">
              Frequently Asked Questions
            </h2>
            <p className="text-grey-60 text-sm lg:text-lg font-medium leading-[1.5]">
              Find answers to common questions about Estatein&apos;s services, property listings, and the real estate process. We&apos;re here to provide clarity and assist you every step of the way.
            </p>
          </ScrollTriggerAnimation>

          <ScrollTriggerAnimation animation="fadeUp">
            <Link
              href="/faq"
              className="w-fit px-5 py-3.5 bg-grey-10 border border-grey-15 rounded-[10px] text-white text-base lg:text-lg font-medium hover:bg-grey-15 transition-colors whitespace-nowrap flex-shrink-0"
            >
              View All FAQ&apos;s
            </Link>
          </ScrollTriggerAnimation>
        </div>

        {/* FAQ Grid */}
        <div className="flex flex-col gap-8 lg:gap-[50px]">
          <ScrollTriggerAnimation animation="fadeUp">
            <div className="flex lg:grid lg:grid-cols-3 gap-5 lg:gap-[30px] w-full overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 scrollbar-hide snap-x snap-mandatory">
              {faqs.map((faq, index) => (
                <div key={faq.id} className="min-w-[280px] sm:min-w-[350px] lg:min-w-0 snap-center">
                  <ScrollTriggerAnimation
                    animation="scale"
                    delay={index * 0.1}
                    className="h-full"
                  >
                    <FAQCard faq={faq} />
                  </ScrollTriggerAnimation>
                </div>
              ))}
            </div>
          </ScrollTriggerAnimation>


          {/* Pagination */}
          <div className="flex items-center justify-between pt-5 border-t border-grey-15">
            <p className="text-grey-60 text-xl font-medium">01 of 10</p>
            <div className="flex items-center gap-2.5">
              <button aria-label="Previous page" className="w-10 h-10 flex items-center justify-center border border-grey-15 rounded-lg bg-grey-10 hover:bg-grey-15 transition-colors">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button aria-label="Next page" className="w-10 h-10 flex items-center justify-center border border-grey-15 rounded-lg bg-grey-10 hover:bg-grey-15 transition-colors">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
