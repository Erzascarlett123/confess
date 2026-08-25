import { useState } from "react";

interface RevealCardProps {
  onNext: () => void;
  onPrevious: () => void;
}

export default function RevealCard({
  onNext,
}: RevealCardProps) {
  const [revealed, setRevealed] = useState(false);

  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">

      <p className="text-sm uppercase tracking-[0.3em] text-white/40">
        APA NIH APA NIH?
      </p>

      <h4 className="mt-4 font-serif text-5xl md:text-7xl">
        Sesuatu yang mungkin udah kamu duga tapi belum tau kapan hal ini bakal datang
      </h4>

      <button
        onClick={() => setRevealed(true)}
        className="mt-12 min-h-32 w-full max-w-md border border-white/10 p-8 transition hover:border-white/30"
      >
        {revealed ? (
          <span className="text-lg text-white/80">
            Aku selalu merhatiin dan mikirin kamu lebih dari yang kamu duga.
          </span>
        ) : (
          <span className="text-white/40">
            Tap kalau yang bagian atas udah dibaca ye
          </span>
        )}
      </button>

      {revealed && (
        <button
          onClick={onNext}
          className="mt-10 border border-white/20 px-8 py-3 text-sm transition hover:bg-white hover:text-black"
        >
          Lanjut Dah
        </button>
      )}

    </section>
  );
}