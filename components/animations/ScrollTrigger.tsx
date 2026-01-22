"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ScrollTriggerProps {
  children: React.ReactNode;
  className?: string;
  animation?: "fadeUp" | "fadeIn" | "scale" | "slideLeft" | "slideRight";
  delay?: number;
}

export function ScrollTriggerAnimation({
  children,
  className = "",
  animation = "fadeUp",
  delay = 0,
}: ScrollTriggerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const element = ref.current;
    let animationConfig: gsap.TweenVars;

    switch (animation) {
      case "fadeUp":
        animationConfig = {
          opacity: 0,
          y: 50,
          duration: 1,
          ease: "power3.out",
        };
        break;
      case "fadeIn":
        animationConfig = {
          opacity: 0,
          duration: 1,
          ease: "power2.out",
        };
        break;
      case "scale":
        animationConfig = {
          opacity: 0,
          scale: 0.8,
          duration: 1,
          ease: "power3.out",
        };
        break;
      case "slideLeft":
        animationConfig = {
          opacity: 0,
          x: -50,
          duration: 1,
          ease: "power3.out",
        };
        break;
      case "slideRight":
        animationConfig = {
          opacity: 0,
          x: 50,
          duration: 1,
          ease: "power3.out",
        };
        break;
      default:
        animationConfig = {
          opacity: 0,
          y: 50,
          duration: 1,
          ease: "power3.out",
        };
    }

    gsap.fromTo(
      element,
      animationConfig,
      {
        ...animationConfig,
        opacity: 1,
        y: animation === "fadeUp" ? 0 : undefined,
        x: animation === "slideLeft" || animation === "slideRight" ? 0 : undefined,
        scale: animation === "scale" ? 1 : undefined,
        delay,
        scrollTrigger: {
          trigger: element,
          start: "top 80%",
          end: "top 20%",
          toggleActions: "play none none reverse",
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [animation, delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
