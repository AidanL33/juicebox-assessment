"use client";
import { useRouter } from "next/navigation";
import animationData from "@/public/lottie/JB2G_JAI.json";
import LottiePlayer from "@/components/animations/LottiePlayer";

import gsap from "gsap";

export default function Home() {
  const router = useRouter();

  const handleStart = () => {
    gsap.to(".lottie-hero", {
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
              size={300}
              className="lottie-hero"
            />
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
