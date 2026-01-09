"use client";

import { useEffect } from "react";
import gsap from "gsap";

export default function useHomeAnimation() {
  useEffect(() => {
    const elements = gsap.utils.toArray<HTMLElement>(".home-animate");

    if (!elements.length) return;

    gsap.fromTo(
      ".home__lottie-gradient",
      {
        opacity: 0,
        scale: 0.9,
      },
      {
        opacity: 0.6,
        scale: 1,
        duration: 1,
        ease: "power3.out",
      }
    );
  }, []);
}
