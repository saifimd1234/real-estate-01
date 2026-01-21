"use client";

import { useState } from "react";

interface FAQ {
  id: number;
  question: string;
  answer: string;
}

interface FAQCardProps {
  faq: FAQ;
}

export function FAQCard({ faq }: FAQCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-grey-08 border border-grey-15 rounded-[12px] p-6 lg:p-[40px] flex flex-col gap-6 lg:gap-[30px] hover:border-purple-60/50 transition-colors h-full">
      <h3 className="text-white text-xl lg:text-2xl font-semibold leading-[1.2] flex-1">{faq.question}</h3>
      <p className="text-grey-60 text-base lg:text-lg font-medium leading-[1.5]">{faq.answer}</p>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-5 py-3.5 bg-grey-10 border border-grey-15 rounded-[10px] text-white text-base lg:text-lg font-medium hover:bg-grey-15 transition-colors w-fit mt-auto"
      >
        Read More
      </button>
    </div>
  );
}
