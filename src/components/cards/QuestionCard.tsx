interface QuestionCardProps {
    onNext: () => void;
    onPrevious: () => void;
  }
  
  export default function QuestionCard({
    onNext,
  }: QuestionCardProps) {
    return (
      <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
  
        <p className="text-sm uppercase tracking-[0.3em] text-white/40">
          Happy or Bad Ending?
        </p>
  
        <h2 className="mt-8 max-w-3xl font-serif text-5xl leading-tight md:text-7xl">
          Jadi begini
        </h2>
  
        <p className="mt-12 text-xl text-white/70">
          Apa kamu mau upgrade hubungan kita buat jadi jauh lebih spesial?
        </p>
  
        <button
          onClick={onNext}
          className="mt-12 border border-white/20 px-8 py-3 text-sm transition hover:bg-white hover:text-black"
        >
          Lanjut Kak
        </button>
  
      </section>
    );
  }