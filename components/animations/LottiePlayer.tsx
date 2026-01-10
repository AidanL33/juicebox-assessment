"use client";

import Lottie from "lottie-react";

type Props = {
  animationData: object;
  size?: number;
  className?: string;
};

export default function LottiePlayer({
  animationData,
  size = 160,
  className,
}: Props) {
  return (
    <div
      className={className}
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Lottie
        animationData={animationData}
        loop
        autoplay
        style={{ width: "100%", height: "100%" }}
        rendererSettings={{
          preserveAspectRatio: "xMidYMid meet",
        }}
      />
    </div>
  );
}
