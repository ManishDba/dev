import Link from "next/link";
import Image from "next/image";

export default function CTASection() {
  return (
    <section className="relative py-32 bg-[#050505] overflow-hidden flex items-center justify-center text-center">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero_roses.jpg"
          alt="Rose Petals Background"
          fill
          className="object-cover opacity-20 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505]"></div>
      </div>

      <div className="container relative z-10 mx-auto px-6">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#FFF8E7] leading-tight mb-10 max-w-4xl mx-auto">
          Bring the <span className="gold-gradient-text">Freshness of Roses</span> Into Your Everyday Ritual.
        </h2>
        <Link 
          href="/products"
          className="inline-block bg-[#C9A227] text-black px-10 py-4 text-sm tracking-widest uppercase font-semibold hover:bg-[#E7C766] hover:scale-105 transition-all rounded-sm shadow-[0_0_20px_rgba(201,162,39,0.3)]"
        >
          Explore Gulab Jal
        </Link>
      </div>
    </section>
  );
}
