"use client";

import Link from "next/link";
import Image from "next/image";

interface Property {
  id: number;
  title: string;
  description: string;
  price: string;
  bedrooms: number;
  bathrooms: number;
  type: string;
  image: string;
}

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  return (
    <div className="bg-grey-08 border border-grey-15 rounded-[12px] p-6 lg:p-[30px] flex flex-col gap-6 hover:border-purple-60/50 transition-colors w-full h-full">
      {/* Image */}
      <div className="w-full aspect-square bg-grey-10 rounded-[10px] overflow-hidden relative flex-shrink-0">
        <Image
          src={property.image}
          alt={property.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col gap-6 flex-1">
        {/* Title and Description */}
        <div className="flex flex-col gap-3">
          <h3 className="text-white text-xl lg:text-2xl font-semibold leading-[1.2]">{property.title}</h3>
          <p className="text-grey-60 text-base lg:text-lg font-medium leading-[1.5]">
            {property.description.split("...")[0]}...
          </p>
          <Link href={`/properties/${property.id}`} className="text-purple-60 text-base lg:text-lg font-medium hover:text-white transition-colors inline-flex items-center gap-1 w-fit mt-1">
            Read More
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        {/* Features */}
        <div className="flex flex-wrap gap-2">
          <div className="px-3 py-1.5 bg-grey-10 border border-grey-15 rounded-[28px] flex items-center gap-1.5 flex-shrink-0">
            <svg className="w-5 h-5 text-white flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span className="text-white text-sm lg:text-base font-medium whitespace-nowrap">{property.bedrooms} Bed</span>
          </div>
          <div className="px-3 py-1.5 bg-grey-10 border border-grey-15 rounded-[28px] flex items-center gap-1.5 flex-shrink-0">
            <svg className="w-5 h-5 text-white flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
            </svg>
            <span className="text-white text-sm lg:text-base font-medium whitespace-nowrap">{property.bathrooms} Bath</span>
          </div>
          <div className="px-3 py-1.5 bg-grey-10 border border-grey-15 rounded-[28px] flex items-center gap-1.5 flex-shrink-0">
            <svg className="w-5 h-5 text-white flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            <span className="text-white text-sm lg:text-base font-medium whitespace-nowrap">{property.type}</span>
          </div>
        </div>

        {/* Price and Button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-auto pt-4 border-t border-grey-15">
          <div className="flex flex-col gap-0.5">
            <p className="text-grey-60 text-sm lg:text-base font-medium">Price</p>
            <p className="text-white text-xl lg:text-2xl font-semibold leading-[1.2]">{property.price}</p>
          </div>
          <Link
            href={`/properties/${property.id}`}
            className="px-5 py-3.5 bg-purple-60 rounded-[10px] text-white text-sm lg:text-base font-medium hover:bg-purple-75 transition-colors whitespace-nowrap text-center"
          >
            View Property Details
          </Link>
        </div>
      </div>
    </div>
  );
}
