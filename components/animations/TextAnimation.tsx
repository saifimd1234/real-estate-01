"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

interface TextAnimationProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function TextAnimation({ children, delay = 0, className = "" }: TextAnimationProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current) {
      gsap.fromTo(
        ref.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay,
          ease: "power3.out",
        }
      );
    }
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
