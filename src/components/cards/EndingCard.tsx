interface EndingCardProps {
    onPrevious: () => void;
  }
  
  export default function EndingCard({
    onPrevious,
  }: EndingCardProps) {
    return (
      <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
  
        <p className="text-sm uppercase tracking-[0.3em] text-white/40">
          The End
        </p>
  
        <h2 className="mt-8 font-serif text-5xl md:text-7xl">
          Terima kasih udah hadir di hidup aku
        </h2>
  
        <p className="mt-8 max-w-lg leading-relaxed text-white/50">
          Apapun yang bakalan terjadi, aku bakal support segala keputusan kamu dan mendengarkan apapun keluh kesah ataupun hal lain nya.
        </p>
  
        <button
          onClick={onPrevious}
          className="mt-12 text-sm text-white/30 underline underline-offset-4 transition hover:text-white"
        >
          Apa kurang jelas? Tap aja ini biar balik lagi ke halaman sebelumnya
        </button>
  
      </section>
    );
  }