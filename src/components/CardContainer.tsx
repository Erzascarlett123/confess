import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import CardRenderer from "./CardRenderer";

import type { Card } from "../types/card";

const cards: Card[] = [
  {
    id: "intro",
    type: "intro",
  },
  {
    id: "memory",
    type: "memory",
  },
  {
    id: "reveal",
    type: "reveal",
  },
  {
    id: "confession",
    type: "confession",
  },
  {
    id: "question",
    type: "question",
  },
  {
    id: "ending",
    type: "ending",
  },
];

export default function CardContainer() {
  const [currentCard, setCurrentCard] = useState(0);

  const nextCard = () => {
    setCurrentCard((current) =>
      Math.min(current + 1, cards.length - 1)
    );
  };

  const previousCard = () => {
    setCurrentCard((current) =>
      Math.max(current - 1, 0)
    );
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0b0b0b] text-white">

      <AnimatePresence mode="wait">
        <motion.div
          key={cards[currentCard].id}
          className="min-h-screen"
          initial={{
            opacity: 0,
            x: 40,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          exit={{
            opacity: 0,
            x: -40,
          }}
          transition={{
            duration: 0.6,
            ease: "easeInOut",
          }}
        >
          <CardRenderer
            card={cards[currentCard]}
            onNext={nextCard}
            onPrevious={previousCard}
          />
        </motion.div>
      </AnimatePresence>

      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 text-xs tracking-widest text-white/40">
        {String(currentCard + 1).padStart(2, "0")} /{" "}
        {String(cards.length).padStart(2, "0")}
      </div>

    </main>
  );
}