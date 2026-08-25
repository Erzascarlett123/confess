import type { Card } from "../types/card";

import IntroCard from "./cards/IntroCard";
import MemoryCard from "./cards/MemoryCard";
import RevealCard from "./cards/RevealCard";
import ConfessionCard from "./cards/ConfessionCard";
import QuestionCard from "./cards/QuestionCard";
import EndingCard from "./cards/EndingCard";

interface CardRendererProps {
  card: Card;
  onNext: () => void;
  onPrevious: () => void;
}

export default function CardRenderer({
  card,
  onNext,
  onPrevious,
}: CardRendererProps) {
  switch (card.type) {
    case "intro":
      return (
        <IntroCard
          onNext={onNext}
          onPrevious={onPrevious}
        />
      );

    case "memory":
      return (
        <MemoryCard
          onNext={onNext}
       
        />
      );

    case "reveal":
      return (
        <RevealCard
          onNext={onNext}
          onPrevious={onPrevious}
        />
      );

    case "confession":
      return (
        <ConfessionCard
          onNext={onNext}
          onPrevious={onPrevious}
        />
      );

    case "question":
      return (
        <QuestionCard
          onNext={onNext}
          onPrevious={onPrevious}
        />
      );

    case "ending":
      return (
        <EndingCard
          onPrevious={onPrevious}
        />
      );

    default:
      return null;
  }
}