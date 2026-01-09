"use client";

import { useFormData } from "@/context/FormContext";
import LottiePlayer from "@/components/animations/LottiePlayer";
import animationData from "@/public/lottie/JB2G_JAI.json";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { Swiper as SwiperType } from "swiper";

export default function ResultPage() {
  const { data } = useFormData();
  const [activeSlide] = useState(0);
  const router = useRouter();
  const swiperRef = useRef<SwiperType>(null);

  const handleBack = () => {
    if (activeSlide === 0) {
      router.push("/form");
    } else {
      swiperRef.current?.slidePrev();
    }
  };

  const handleContinue = () => {
    router.push("/");
  };

  return (
    <main className="result">
      <header className="tutorial_header">
        <button className="back_icon" onClick={handleBack}>
          ←
        </button>
        <div className="tutorial_logo">juicebox</div>
        <div />
      </header>

      <div className="result_visual">
        <LottiePlayer animationData={animationData} size={48} />
      </div>

      <p>
        Thanks, <strong>{data.firstName}</strong>! Now it’s time to get a
        reality check.
      </p>

      <p>This will take 2–3 minutes.</p>

      <button className="tutorial_cta solid" onClick={handleContinue}>
        Continue
      </button>
    </main>
  );
}
