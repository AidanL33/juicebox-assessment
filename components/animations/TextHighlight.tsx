import { useTextHighlight } from "@/hooks/useTextHighlight";

interface TextHighlightProps {
  text: string;
  isActive: boolean;
  duration?: number;
}

export function TextHighlight({
  text,
  isActive,
  duration = 3000,
}: TextHighlightProps) {
  const highlightedText = useTextHighlight(text, isActive, duration);

  return (
    <span>
      <span className="text-highlight-active">{highlightedText}</span>
      <span className="text-highlight-inactive">
        {text.substring(highlightedText.length)}
      </span>
    </span>
  );
}
