import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative w-full h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-[#050505]">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero_roses.jpg"
          alt="Fresh Indian Roses"
          fill
          className="object-cover opacity-40 transform scale-105 hover:scale-100 transition-transform duration-[10s]"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-transparent"></div>
      </div>

      <div className="container relative z-10 mx-auto px-6 md:px-12 flex flex-col items-center md:items-start text-center md:text-left mt-20">
        <span className="text-[#C9A227] font-serif tracking-[0.2em] uppercase text-sm md:text-base mb-6 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
          Bauhare Group of Industries
        </span>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-[#FFF8E7] leading-tight mb-6 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}>
          Pure Rose. <br />
          <span className="gold-gradient-text">Pure Tradition.</span>
        </h1>
        
        <p className="text-gray-300 text-lg md:text-xl max-w-2xl mb-10 opacity-0 animate-fade-in-up font-light tracking-wide" style={{ animationDelay: '0.6s', animationFillMode: 'forwards' }}>
          Naturally refreshing Gulab Jal crafted with care for everyday beauty and freshness.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.8s', animationFillMode: 'forwards' }}>
          <Link 
            href="/gulab-jal"
            className="bg-[#C9A227] text-black px-8 py-4 text-sm tracking-widest uppercase font-semibold hover:bg-[#E7C766] transition-colors flex items-center justify-center rounded-sm"
          >
            Explore Gulab Jal
          </Link>
          <Link 
            href="/about"
            className="border border-[#C9A227] text-[#C9A227] px-8 py-4 text-sm tracking-widest uppercase font-semibold hover:bg-[#C9A227]/10 transition-colors flex items-center justify-center rounded-sm"
          >
            Discover B.G.I.
          </Link>
        </div>
      </div>
    </section>
  );
}
