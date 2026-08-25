import { motion } from "motion/react";

interface MemoryCardProps {
  onNext: () => void;
}

export default function MemoryCard({
  onNext,
}: MemoryCardProps) {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-6">

      <p className="text-sm uppercase tracking-[0.3em] text-white/40">
        Nostalgia
      </p>

      <h2 className="mt-4 font-serif text-5xl md:text-7xl">
        Do you remember?
      </h2>

      <motion.div
        className="relative mt-12 w-full max-w-lg -rotate-2 overflow-hidden bg-white p-3 shadow-2xl"
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="relative overflow-hidden">
          <img
            src="/images/Beginning.jpeg"
            alt="A memory"
            className="h-[400px] w-full object-cover grayscale-[20%]"
          />

          <div className="absolute inset-0 bg-black/10" />
        </div>
      </motion.div>

      <p className="mt-8 max-w-lg text-center leading-relaxed text-white/60">
        Awalnya berkesan biasa aja, tapi hal itu jadi hal yang penting
        dalam pertemuan kita.
      </p>

      <button
        onClick={onNext}
        className="mt-10 border border-white/20 px-8 py-3 text-sm transition hover:bg-white hover:text-black"
      >
        LESGOO
      </button>

    </section>
  );
}