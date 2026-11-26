import Image from "next/image";
import Link from "next/link";
import { Sparkles, Utensils, HeartHandshake, ShieldCheck } from "lucide-react";

export default function GulabJalFeature() {
  return (
    <section className="py-24 bg-[#F8E5E7] relative overflow-hidden">
      {/* Decorative ambient background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#E8A0A8]/25 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 text-center flex flex-col items-center relative z-10">
        <span className="text-[#C9A227] font-serif tracking-[0.2em] uppercase text-xs md:text-sm mb-3">
          100% Pure & Natural
        </span>
        <h2 className="text-4xl md:text-5xl font-serif text-[#241A12] mb-4">
          The Essence of Fresh Roses
        </h2>
        <p className="text-[#241A12]/75 text-base md:text-lg max-w-2xl mx-auto mb-16 leading-relaxed">
          B.G.I. Gulab Jal is an authentic floral distillate crafted from handpicked roses.
          Free from artificial fragrance, parabens, alcohol, and harmful chemicals.
        </p>

        {/* Feature Grid with Real Product Image */}
        <div className="relative w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Left Features */}
          <div className="flex flex-col gap-8 text-center md:text-right order-2 md:order-1">
            <div className="p-6 bg-white/70 backdrop-blur-sm rounded-lg border border-[#C9A227]/20 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-center md:justify-end gap-3 mb-2">
                <h4 className="text-xl font-serif text-[#241A12]">100% Pure & Natural</h4>
                <Sparkles size={22} className="text-[#C9A227]" />
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">
                No added chemicals, parabens, or alcohol. Safe, clean, and refreshing distillate.
              </p>
            </div>

            <div className="p-6 bg-white/70 backdrop-blur-sm rounded-lg border border-[#C9A227]/20 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-center md:justify-end gap-3 mb-2">
                <h4 className="text-xl font-serif text-[#241A12]">Cooking & Beverages</h4>
                <Utensils size={22} className="text-[#C9A227]" />
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">
                Elevates Biryani, Mughlai delicacies, Kheer, Lassi, Falooda, and festive sweets.
              </p>
            </div>
          </div>

          {/* Center Product Image */}
          <div className="relative flex flex-col items-center justify-center order-1 md:order-2">
            <div className="relative w-[300px] h-[340px] md:w-[320px] md:h-[380px] rounded-2xl overflow-hidden shadow-2xl border-4 border-white/80 group">
              <Image
                src="/gulab_jal_features.jpg"
                alt="BGI Gulab Jal Pure Rose Water Bottle"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 text-center">
                <span className="text-xs font-serif tracking-widest uppercase text-[#FFF8E7]">
                  Available in 3 Sizes
                </span>
                <p className="text-sm font-semibold text-[#C9A227]">
                  60 ml &bull; 120 ml &bull; 200 ml
                </p>
              </div>
            </div>
          </div>

          {/* Right Features */}
          <div className="flex flex-col gap-8 text-center md:text-left order-3">
            <div className="p-6 bg-white/70 backdrop-blur-sm rounded-lg border border-[#C9A227]/20 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                <HeartHandshake size={22} className="text-[#C9A227]" />
                <h4 className="text-xl font-serif text-[#241A12]">Skin & Face Toner</h4>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">
                Gently hydrates, refreshes, and balances skin tone for your daily beauty ritual.
              </p>
            </div>

            <div className="p-6 bg-white/70 backdrop-blur-sm rounded-lg border border-[#C9A227]/20 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                <ShieldCheck size={22} className="text-[#C9A227]" />
                <h4 className="text-xl font-serif text-[#241A12]">Chemical Free</h4>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">
                Cruelty-free formulation made with strict quality and hygiene standards.
              </p>
            </div>
          </div>
        </div>

        {/* Sizes Quick Pills & CTA */}
        <div className="mt-14 flex flex-col sm:flex-row items-center gap-4">
          <Link
            href="/gulab-jal"
            className="bg-[#241A12] text-[#FFF8E7] px-8 py-3 rounded-sm font-medium text-sm uppercase tracking-wider hover:bg-[#C9A227] hover:text-black transition-colors"
          >
            Explore Gulab Jal Details
          </Link>
          <Link
            href="/products"
            className="border border-[#241A12] text-[#241A12] px-8 py-3 rounded-sm font-medium text-sm uppercase tracking-wider hover:bg-[#241A12] hover:text-[#FFF8E7] transition-colors"
          >
            View 60ml, 120ml & 200ml Packs
          </Link>
        </div>
      </div>
    </section>
  );
}
