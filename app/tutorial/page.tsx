"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import type { Swiper as SwiperType } from "swiper";
import { TextHighlight } from "@/components/animations/TextHighlight";
import LottiePlayer from "@/components/animations/LottiePlayer";
import animationData from "@/public/lottie/JB2G_JAI.json";

import "swiper/css";
import "swiper/css/pagination";

export default function TutorialPage() {
  const router = useRouter();
  const swiperRef = useRef<SwiperType>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    "Professionals around the world shared how they feel about technology and I've listened. Now it's your turn.",
    "I'll ask you a handful of meaningful questions and compare your responses with people in your industry.",
    "You'll get insights into current industry sentiments and a reality check about technology in a few minutes. Deal? Great!",
  ];

  const handleBack = () => {
    if (activeSlide === 0) {
      router.push("/");
    } else {
      swiperRef.current?.slidePrev();
    }
  };

  const handleRefresh = () => {
    setActiveSlide(0);
    swiperRef.current?.slideTo(0);
  };

  return (
    <main className="tutorial">
      {/*Header*/}
      <header className="tutorial_header">
        <button className="tutorial_icon" onClick={handleBack}>
          ←
        </button>
        <div className="tutorial_logo">juicebox</div>
        <button className="tutorial_icon" onClick={handleRefresh}>
          ↻
        </button>
      </header>

      {/* Lottie Animation */}
      <div className="tutorial_visual">
        <LottiePlayer animationData={animationData} size={160} />
      </div>

      {/*Swiper*/}
      <Swiper
        modules={[Pagination]}
        pagination={{ clickable: true }}
        slidesPerView={1}
        className="tutorial_swiper"
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        onSlideChange={(swiper) => {
          setActiveSlide(swiper.activeIndex);
        }}
      >
        {/* Step 1 */}
        <SwiperSlide>
          <div className="tutorial_content">
            <p>
              <TextHighlight
                text={slides[0]}
                isActive={activeSlide === 0}
                duration={10000}
              />
            </p>
            <button
              className="tutorial_cta outline"
              onClick={() => swiperRef.current?.slideNext()}
            >
              Continue
            </button>
          </div>
        </SwiperSlide>

        {/* Step 2 */}
        <SwiperSlide>
          <div className="tutorial_content">
            <p>
              <TextHighlight
                text={slides[1]}
                isActive={activeSlide === 1}
                duration={10000}
              />
            </p>
            <button
              className="tutorial_cta outline"
              onClick={() => swiperRef.current?.slideNext()}
            >
              Continue
            </button>
          </div>
        </SwiperSlide>

        {/* Step 3 */}
        <SwiperSlide>
          <div className="tutorial_content">
            <p>
              <TextHighlight
                text={slides[2]}
                isActive={activeSlide === 2}
                duration={10000}
              />
            </p>
          </div>

          <button
            className="tutorial_cta solid"
            onClick={() => router.push("/form")}
          >
            Get Started
          </button>
        </SwiperSlide>
      </Swiper>
    </main>
  );
}
