"use client";

import Lottie from "lottie-react";

type Props = {
  animationData: object;
  size?: number;
  className?: string;
};

export default function LottiePlayer({
  animationData,
}: // size = 200,
// className,
Props) {
  return (
    <div
      // className={className}
      aria-hidden="true"
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Lottie
        animationData={animationData}
        loop
        autoplay
        rendererSettings={{
          preserveAspectRatio: "xMidYMid meet",
        }}
      />
    </div>
  );
}
