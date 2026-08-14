import { CheckCircle2, Factory, Leaf, Gem } from "lucide-react";

export default function WhyChoose() {
  const points = [
    { icon: <Factory size={28} className="text-[#C9A227]" />, title: "Indian Manufacturing" },
    { icon: <CheckCircle2 size={28} className="text-[#C9A227]" />, title: "Quality Focused" },
    { icon: <Leaf size={28} className="text-[#C9A227]" />, title: "Traditional Inspiration" },
    { icon: <Gem size={28} className="text-[#C9A227]" />, title: "Modern Presentation" },
  ];

  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Decorative Gold Pattern (Abstract) */}
      <div className="absolute top-0 right-0 w-[40vw] h-[40vw] max-w-[600px] max-h-[600px] border-[1px] border-[#C9A227]/10 rounded-full translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[30vw] h-[30vw] max-w-[400px] max-h-[400px] border-[1px] border-[#C9A227]/10 rounded-full -translate-x-1/2 translate-y-1/2"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 text-center text-[#FFF8E7]">
        <h2 className="text-4xl md:text-5xl font-serif mb-16 text-[#FFF8E7]">
          Why Choose <span className="gold-gradient-text">B.G.I.?</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {points.map((point, index) => (
            <div key={index} className="flex flex-col items-center group">
              <div className="w-20 h-20 rounded-full border border-[#C9A227]/30 flex items-center justify-center mb-6 bg-black group-hover:border-[#C9A227] group-hover:bg-[#C9A227]/5 transition-all duration-300">
                {point.icon}
              </div>
              <h3 className="text-lg font-serif tracking-wide">{point.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
