import { Droplets, Sparkles, Utensils, ShieldCheck } from "lucide-react";

export default function ProductBenefits() {
  const benefits = [
    {
      icon: <Sparkles size={32} className="text-[#C9A227]" />,
      title: "100% Pure & Natural",
      description: "Distilled from carefully selected roses with zero artificial fragrance or added chemicals.",
    },
    {
      icon: <Utensils size={32} className="text-[#C9A227]" />,
      title: "Cooking & Beverages",
      description: "The secret flavor for royal Biryani, desserts, Kheer, Lassi, Falooda, and festive sweets.",
    },
    {
      icon: <Droplets size={32} className="text-[#C9A227]" />,
      title: "Skin Hydration",
      description: "A gentle, alcohol-free facial toner that calms, hydrates, and restores natural skin radiance.",
    },
    {
      icon: <ShieldCheck size={32} className="text-[#C9A227]" />,
      title: "Paraben & Cruelty Free",
      description: "Clean formulation free from phthalates, parabens, and alcohol. Available in 60ml, 120ml & 200ml.",
    },
  ];

  return (
    <section className="py-24 bg-[#FFF8E7]">
      <div className="container mx-auto px-6 md:px-12 text-center">
        <span className="text-[#C9A227] font-serif tracking-widest uppercase text-xs md:text-sm mb-3 block">
          Versatile Natural Essence
        </span>
        <h2 className="text-4xl md:text-5xl font-serif text-[#241A12] mb-6">
          A Simple Ritual of Freshness
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-16 text-base leading-relaxed">
          From traditional culinary recipes to rejuvenating skincare rituals, B.G.I. Gulab Jal brings authentic Indian rose perfection into your daily life.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-white p-8 md:p-10 rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[#C9A227]/20 flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="w-16 h-16 rounded-full bg-[#F8E5E7] flex items-center justify-center mb-6">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-serif text-[#241A12] mb-3">{benefit.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
