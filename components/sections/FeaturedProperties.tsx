"use client";

import { ScrollTriggerAnimation } from "@/components/animations/ScrollTrigger";
import { PropertyCard } from "@/components/cards/PropertyCard";
import Link from "next/link";
import Image from "next/image";

const properties = [
  {
    id: 1,
    title: "Seaside Serenity Villa",
    description: "A stunning 4-bedroom, 3-bathroom villa in a peaceful suburban neighborhood... Read More",
    price: "$550,000",
    bedrooms: 4,
    bathrooms: 3,
    type: "Villa",
    image: "/images/property-1.png",
  },
  {
    id: 2,
    title: "Metropolitan Haven",
    description: "A chic and fully-furnished 2-bedroom apartment with panoramic city views... Read More",
    price: "$550,000",
    bedrooms: 2,
    bathrooms: 2,
    type: "Villa",
    image: "/images/property-2.png",
  },
  {
    id: 3,
    title: "Rustic Retreat Cottage",
    description: "An elegant 3-bedroom, 2.5-bathroom townhouse in a gated community... Read More",
    price: "$550,000",
    bedrooms: 3,
    bathrooms: 3,
    type: "Villa",
    image: "/images/property-3.png",
  },
];

export function FeaturedProperties() {
  return (
    <section className="pt-[100px] lg:pt-[200px] pb-20 px-5 lg:px-[80px] overflow-hidden">
      <div className="max-w-[1596px] mx-auto w-full">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 lg:gap-[200px] mb-10 lg:mb-20">
          <ScrollTriggerAnimation animation="fadeUp" className="flex-1 relative">
            <div className="absolute left-[-20px] top-[-40px] w-[68.4px] h-[30px] opacity-20 pointer-events-none">
              <Image src="/images/abstract-design-2.svg" alt="" width={68.4} height={30} className="w-full h-full" />
            </div>
            <h2 className="text-white text-[48px] font-semibold leading-[1.5] mb-[14px]">
              Featured Properties
            </h2>
            <p className="text-grey-60 text-lg font-medium leading-[1.5]">
              Explore our handpicked selection of featured properties. Each listing offers a glimpse into exceptional homes and investments available through Estatein. Click &quot;View Details&quot; for more information.
            </p>
          </ScrollTriggerAnimation>

          <ScrollTriggerAnimation animation="fadeUp">
            <Link
              href="/properties"
              className="px-6 py-[18px] bg-grey-10 border border-grey-15 rounded-[10px] text-white text-lg font-medium hover:bg-grey-15 transition-colors whitespace-nowrap flex-shrink-0"
            >
              View All Properties
            </Link>
          </ScrollTriggerAnimation>
        </div>

        {/* Properties Grid */}
        <div className="flex flex-col gap-8 lg:gap-[50px]">
          <ScrollTriggerAnimation animation="fadeUp">
            <div className="flex lg:grid lg:grid-cols-3 gap-5 lg:gap-[30px] w-full overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 scrollbar-hide snap-x snap-mandatory">
              {properties.map((property, index) => (
                <div key={property.id} className="min-w-[280px] sm:min-w-[350px] lg:min-w-0 snap-center">
                  <ScrollTriggerAnimation
                    animation="scale"
                    delay={index * 0.1}
                    className="h-full"
                  >
                    <PropertyCard property={property} />
                  </ScrollTriggerAnimation>
                </div>
              ))}
            </div>
          </ScrollTriggerAnimation>


          {/* Pagination */}
          <div className="flex items-center justify-between pt-5 border-t border-grey-15">
            <p className="text-grey-60 text-xl font-medium">01 of 60</p>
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
