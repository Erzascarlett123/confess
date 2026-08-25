interface ConfessionCardProps {
    onNext: () => void;
    onPrevious: () => void;
  }
  
  export default function ConfessionCard({
    onNext,
  }: ConfessionCardProps) {
    return (
      <section className="flex min-h-screen items-center justify-center px-6">
  
        <div className="max-w-3xl text-center">
  
          <p className="text-sm uppercase tracking-[0.3em] text-white/40">
            Kasih nafas dulu
          </p>
  
          <h4 className="mt-8 font-serif text-5xl leading-tight md:text-7xl">
            Disinah hal utama yang mau aku bahas
            <br />
            yang selalu jadi bahan pertanyaan 'Kapan Nih?'
          </h4>
  
          <p className="mx-auto mt-12 max-w-2xl text-lg leading-loose text-white/60">
            Ini bakalan jadi hal yang menegangkan sih jujur.
            Gue bikin ini ditanggal 26 Agustus 2026, dari jam 3 sampai ga tau kapan ini bakalan beres.
          </p>
  
          <button
            onClick={onNext}
            className="mt-12 border border-white/20 px-8 py-3 text-sm transition hover:bg-white hover:text-black"
          >
            Lanjut lah, Nanggung
          </button>
  
        </div>
  
      </section>
    );
  }