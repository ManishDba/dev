import { Droplets, Sparkles, Sun, ShieldCheck } from "lucide-react";

export default function ProductBenefits() {
  const benefits = [
    {
      icon: <Droplets size={32} className="text-[#C9A227]" />,
      title: "Refreshing",
      description: "A refreshing addition to your daily self-care routine.",
    },
    {
      icon: <Sparkles size={32} className="text-[#C9A227]" />,
      title: "Rose Essence",
      description: "Inspired by the timeless beauty of fresh roses.",
    },
    {
      icon: <Sun size={32} className="text-[#C9A227]" />,
      title: "Everyday Care",
      description: "Designed for simple and convenient everyday use.",
    },
    {
      icon: <ShieldCheck size={32} className="text-[#C9A227]" />,
      title: "Premium Quality",
      description: "Crafted with attention to quality and presentation.",
    },
  ];

  return (
    <section className="py-24 bg-[#FFF8E7]">
      <div className="container mx-auto px-6 md:px-12 text-center">
        <span className="text-[#C9A227] font-serif tracking-widest uppercase text-sm mb-4 block">The Experience</span>
        <h2 className="text-4xl md:text-5xl font-serif text-[#241A12] mb-16">A Simple Ritual of Freshness</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-white p-10 rounded-sm shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[#C9A227]/10 flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300">
              <div className="w-16 h-16 rounded-full bg-[#F8E5E7] flex items-center justify-center mb-6">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-serif text-[#241A12] mb-4">{benefit.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
