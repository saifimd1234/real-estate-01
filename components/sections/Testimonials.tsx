"use client";

import { ScrollTriggerAnimation } from "@/components/animations/ScrollTrigger";
import { TestimonialCard } from "@/components/cards/TestimonialCard";
import Link from "next/link";
import Image from "next/image";

const testimonials = [
  {
    id: 1,
    title: "Exceptional Service!",
    content: "Our experience with Estatein was outstanding. Their team's dedication and professionalism made finding our dream home a breeze. Highly recommended!",
    author: "Wade Warren",
    location: "USA, California",
    avatar: "/images/avatar-1.png",
  },
  {
    id: 2,
    title: "Efficient and Reliable",
    content: "Estatein provided us with top-notch service. They helped us sell our property quickly and at a great price. We couldn't be happier with the results.",
    author: "Emelie Thomson",
    location: "USA, Florida",
    avatar: "/images/avatar-2.png",
  },
  {
    id: 3,
    title: "Trusted Advisors",
    content: "The Estatein team guided us through the entire buying process. Their knowledge and commitment to our needs were impressive. Thank you for your support!",
    author: "John Mans",
    location: "USA, Nevada",
    avatar: "/images/avatar-3.png",
  },
];

export function Testimonials() {
  return (
    <section className="py-10 lg:py-20 px-5 lg:px-[162px] overflow-hidden">
      <div className="max-w-[1596px] mx-auto w-full">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 lg:gap-[200px] mb-10 lg:mb-20">
          <ScrollTriggerAnimation animation="fadeUp" className="flex-1 relative">
            <div className="absolute left-[-10px] lg:left-[-20px] top-[-30px] lg:top-[-40px] w-[50px] lg:w-[68.4px] h-[22px] lg:h-[30px] opacity-20 pointer-events-none">
              <Image src="/images/abstract-design-1.svg" alt="" width={68.4} height={30} className="w-full h-full" />
            </div>
            <h2 className="text-white text-[28px] lg:text-[48px] font-semibold leading-[1.2] lg:leading-[1.5] mb-2 lg:mb-[14px]">
              What Our Clients Say
            </h2>
            <p className="text-grey-60 text-sm lg:text-lg font-medium leading-[1.5]">
              Read the success stories and heartfelt testimonials from our valued clients. Discover why they chose Estatein for their real estate needs.
            </p>
          </ScrollTriggerAnimation>

          <ScrollTriggerAnimation animation="fadeUp">
            <Link
              href="/testimonials"
              className="w-fit px-5 py-3.5 bg-grey-10 border border-grey-15 rounded-[10px] text-white text-base lg:text-lg font-medium hover:bg-grey-15 transition-colors whitespace-nowrap flex-shrink-0"
            >
              View All Testimonials
            </Link>
          </ScrollTriggerAnimation>
        </div>

        {/* Testimonials Grid */}
        <div className="flex flex-col gap-8 lg:gap-[50px]">
          <ScrollTriggerAnimation animation="fadeUp">
            <div className="flex lg:grid lg:grid-cols-3 gap-5 lg:gap-[30px] w-full overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 scrollbar-hide snap-x snap-mandatory">
              {testimonials.map((testimonial, index) => (
                <div key={testimonial.id} className="min-w-[280px] sm:min-w-[350px] lg:min-w-0 snap-center">
                  <ScrollTriggerAnimation
                    animation="scale"
                    delay={index * 0.1}
                    className="h-full"
                  >
                    <TestimonialCard testimonial={testimonial} />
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
