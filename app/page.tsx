"use client";
import { useRouter } from "next/navigation";
import animationData from "@/public/lottie/JB2G_JAI.json";
import LottiePlayer from "@/components/animations/LottiePlayer";
import { useEffect } from "react";

import gsap from "gsap";

export default function Home() {
  const router = useRouter();

  const handleStart = () => {
    gsap.to([".lottie-hero", ".float-item"], {
      scale: 0.6,
      y: -80,
      opacity: 0,
      duration: 0.6,
      ease: "power3.inOut",
      onComplete: () => {
        router.push("/tutorial");
      },
    });
  };

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    gsap.utils.toArray(".float-item").forEach((item: any, i) => {
      gsap.to(item, {
        y: () => gsap.utils.random(-12, 12),
        x: () => gsap.utils.random(-8, 8),
        duration: gsap.utils.random(3, 5),
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: i * 0.2,
      });
    });
  }, []);

  return (
    <main className="home">
      <header className="home_header home-animate">
        <span className="home_logo">juicebox</span>
      </header>

      <section className="home_content">
        <div className="home_visual-wrapper home-animate">
          <div className="home_lottie-gradient" />
          <div className="home_visual">
            <LottiePlayer
              animationData={animationData}
              size={800}
              className="lottie-hero"
            />

            {/* Floating text */}
            <div className="floating-text">
              <span className="float-item f1">
                WA businesses feel confident about future growth
              </span>
              <span className="float-item f2">AI can’t replace creativity</span>
              <span className="float-item f3">Sales measure true success</span>
              <span className="float-item f4">
                Human connection drives WA business
              </span>
              <span className="float-item f5">
                The primary barrier to digital transformation is financial
                investment
              </span>
            </div>
          </div>
        </div>

        <h1 className="home_title">
          Compare your thoughts on{" "}
          <span className="home_gradient">technology</span> with current
          industry opinions.
        </h1>

        <button className="home_cta" onClick={handleStart}>
          Get a reality check
        </button>
      </section>
    </main>
  );
}
