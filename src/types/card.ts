export type CardType =
  | "intro"
  | "memory"
  | "reveal"
  | "confession"
  | "question"
  | "ending";

export interface Card {
  id: string;
  type: CardType;
}