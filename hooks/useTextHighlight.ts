import { useEffect, useRef, useState } from "react";

export function useTextHighlight(
  text: string,
  isActive: boolean,
  duration: number = 3000
) {
  const [highlightedText, setHighlightedText] = useState<string>("");
  const animationRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!isActive) {
      setHighlightedText("");
      if (animationRef.current) {
        clearInterval(animationRef.current);
        animationRef.current = null;
      }
      return;
    }

    let currentIndex = 0;
    const totalChars = text.length;
    const charsPerFrame = Math.max(1, Math.ceil(totalChars / (duration / 50)));

    const animate = () => {
      setHighlightedText((prev) => {
        const nextIndex = currentIndex;
        currentIndex += charsPerFrame;

        if (nextIndex <= totalChars) {
          return text.substring(0, nextIndex);
        } else {
          if (animationRef.current) {
            clearInterval(animationRef.current);
            animationRef.current = null;
          }
          return prev;
        }
      });
    };

    animationRef.current = setInterval(animate, 50);

    return () => {
      if (animationRef.current) {
        clearInterval(animationRef.current);
        animationRef.current = null;
      }
    };
  }, [isActive, text, duration]);

  return highlightedText;
}
