import Image from "next/image";

export default function GulabJalFeature() {
  return (
    <section className="py-24 bg-[#F8E5E7]">
      <div className="container mx-auto px-6 md:px-12 text-center flex flex-col items-center">
        <h2 className="text-4xl md:text-5xl font-serif text-[#241A12] mb-4">The Essence of Fresh Roses</h2>
        <p className="text-[#241A12]/70 text-lg max-w-xl mx-auto mb-16">
          Pure Gulab Jal for a naturally refreshing experience.
        </p>

        <div className="relative w-full max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-center gap-12">
          {/* Left Features */}
          <div className="flex flex-col gap-10 md:w-1/3 text-right">
            <div>
              <h4 className="text-xl font-serif text-[#C9A227] mb-2">Rose Inspired</h4>
              <p className="text-sm text-gray-700">Derived from the finest natural petals.</p>
            </div>
            <div>
              <h4 className="text-xl font-serif text-[#C9A227] mb-2">Refreshing</h4>
              <p className="text-sm text-gray-700">Instantly hydrates and uplifts your mood.</p>
            </div>
          </div>

          {/* Center Bottle Mockup */}
          <div className="relative h-[450px] w-full md:w-1/3 flex justify-center items-center">
            {/* Soft glow behind bottle */}
            <div className="absolute w-[300px] h-[300px] bg-[#E8A0A8]/30 rounded-full blur-3xl"></div>
            <div className="relative w-[180px] h-[380px] bg-white/40 backdrop-blur-md rounded-t-full rounded-b-lg border border-white/60 shadow-xl flex flex-col items-center justify-start pt-6 overflow-hidden">
                <div className="w-12 h-16 bg-gradient-to-b from-[#E7C766] to-[#C9A227] rounded-sm shadow-inner mb-6"></div>
                <div className="w-3/4 h-[1px] bg-[#C9A227]/30 mb-12"></div>
                <div className="text-center px-4">
                  <h3 className="font-serif text-[#241A12] text-xl tracking-widest border-b border-[#241A12]/20 pb-2 mb-2">B.G.I.</h3>
                  <p className="text-[10px] uppercase tracking-widest text-gray-600">Premium</p>
                  <p className="text-xs font-serif text-[#241A12] mt-4">GULAB JAL</p>
                </div>
                {/* Liquid simulation */}
                <div className="absolute bottom-0 w-full h-[60%] bg-[#E8A0A8]/10 backdrop-blur-sm border-t border-white/30"></div>
            </div>
          </div>

          {/* Right Features */}
          <div className="flex flex-col gap-10 md:w-1/3 text-left">
            <div>
              <h4 className="text-xl font-serif text-[#C9A227] mb-2">Carefully Crafted</h4>
              <p className="text-sm text-gray-700">Manufactured with strict quality standards.</p>
            </div>
            <div>
              <h4 className="text-xl font-serif text-[#C9A227] mb-2">Everyday Use</h4>
              <p className="text-sm text-gray-700">Gentle enough for your daily skincare ritual.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
