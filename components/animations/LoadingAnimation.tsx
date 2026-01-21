"use client";

import { useEffect, useState } from "react";
import { gsap } from "gsap";

export function LoadingAnimation() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.to(".loading-overlay", {
      opacity: 0,
      duration: 0.5,
      delay: 0.5,
      ease: "power2.out",
    }).call(() => {
      setIsLoading(false);
    });
  }, []);

  if (!isLoading) return null;

  return (
    <div className="loading-overlay fixed inset-0 z-[9999] bg-grey-08 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 border-4 border-purple-60 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-grey-60 text-lg font-medium">Loading...</p>
      </div>
    </div>
  );
}
