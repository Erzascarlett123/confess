interface IntroCardProps {
    onNext: () => void;
    onPrevious: () => void;
  }
  
  export default function IntroCard({
    onNext,
  }: IntroCardProps) {
    return (
      <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
  
        <p className="mb-6 text-sm uppercase tracking-[0.4em] text-white/40">
          Ada sesuatu yang mau aku sampein ke kamu
        </p>
  
        <h1 className="font-serif text-6xl tracking-tight md:text-8xl">
          Tentunya Untuk Kamu.
        </h1>
  
        <p className="mt-8 max-w-md text-white/50">
          Aku ngebuat ini bertujuan buat kamu melihat sesuatu yang spesial
        </p>
  
        <button
          onClick={onNext}
          className="mt-12 border border-white/20 px-8 py-3 text-sm transition hover:bg-white hover:text-black"
        >
          LESGOO
        </button>
  
      </section>
    );
  }