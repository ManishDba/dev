import Image from "next/image";
import Link from "next/link";
import { Check, Sparkles, Utensils, Heart, Shield } from "lucide-react";

export default function Products() {
  const products = [
    {
      name: "B.G.I. Gulab Jal",
      volume: "60 ml",
      badge: "Compact / Everyday Carry",
      desc: "Perfect pocket and vanity size for daily facial hydration, soothing mists, and quick flavor accents in sweets & shakes.",
      img: "/gulab_jal_60ml.jpg",
      idealFor: "On-the-go skincare, handbag friendly, trial & gifting",
      features: [
        "100% Pure & Natural Floral Distillate",
        "Free from alcohol & parabens",
        "Pocket & travel friendly bottle",
        "Safe for desserts, tea & shakes",
      ],
    },
    {
      name: "B.G.I. Gulab Jal",
      volume: "120 ml",
      badge: "Most Popular / Daily Household",
      desc: "The essential household size for everyday skincare, DIY face masks, and family beverage flavorings like rose lassi & sherbet.",
      img: "/gulab_jal_features.jpg",
      idealFor: "Daily dressing table ritual & daily kitchen use",
      features: [
        "Balanced household quantity",
        "Natural skin toner & hydrator",
        "Paraben Free, Chemical Free, Cruelty Free",
        "Authentic aroma and refreshing taste",
      ],
    },
    {
      name: "B.G.I. Gulab Jal",
      volume: "200 ml",
      badge: "Chef & Festive Value Size",
      desc: "The grand value edition crafted for culinary passion: authentic Biryanis, Mughlai cuisine, Kheer, Bengali sweets, ice cream, and festive feasts.",
      img: "/gulab_jal_sizes.jpg",
      idealFor: "Mughlai recipes, sweets, restaurants & big families",
      features: [
        "Best value per ml",
        "Authentic aroma for Mughlai dishes & Biryani",
        "Traditional festive sweet preparations",
        "Zero artificial colours or chemical additives",
      ],
    },
  ];

  const highlights = [
    { icon: <Sparkles className="text-[#C9A227]" size={24} />, title: "100% Natural", desc: "Pure floral distillate with zero added chemicals." },
    { icon: <Shield className="text-[#C9A227]" size={24} />, title: "Paraben & Alcohol Free", desc: "Safe, gentle, and cruelty-free formulation." },
    { icon: <Utensils className="text-[#C9A227]" size={24} />, title: "Culinary & Beverage Grade", desc: "Perfect for biryani, kheer, lassi, falooda & sweets." },
    { icon: <Heart className="text-[#C9A227]" size={24} />, title: "Skin Hydration & Care", desc: "Daily gentle toner for natural glowing skin." },
  ];

  return (
    <div className="pt-28 pb-24 min-h-screen bg-[#FFF8E7] text-[#050505]">
      <div className="container mx-auto px-6 md:px-12">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#C9A227] font-serif tracking-[0.2em] uppercase text-xs md:text-sm font-semibold mb-3 block">
            Pure Rose Water Range
          </span>
          <h1 className="text-4xl md:text-6xl font-serif text-[#241A12] mb-6">
            Our Gulab Jal Collection
          </h1>
          <p className="text-gray-700 text-base md:text-lg leading-relaxed">
            Experience the natural purity of B.G.I. Gulab Jal, available in three convenient sizes —
            <strong className="text-[#241A12]"> 60ml, 120ml, and 200ml </strong>
            bottles tailored for your beauty rituals and culinary masterpieces.
          </p>
        </div>

        {/* Featured Family Banner */}
        <div className="mb-20 bg-gradient-to-r from-[#241A12] via-[#35251B] to-[#241A12] rounded-2xl overflow-hidden shadow-2xl text-[#FFF8E7] border border-[#C9A227]/30">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center">
            <div className="p-8 md:p-14 flex flex-col justify-center">
              <span className="inline-block bg-[#C9A227] text-black text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-sm w-fit mb-4">
                Full Family Range
              </span>
              <h2 className="text-3xl md:text-4xl font-serif text-[#FFF8E7] mb-4">
                100% Pure & Natural Rose Water
              </h2>
              <p className="text-gray-300 text-base leading-relaxed mb-6">
                Whether you need a portable 60ml bottle for your purse, a 120ml bottle for daily skincare, or a 200ml value pack for authentic cooking, B.G.I. delivers uncompromised purity in every drop.
              </p>
              <div className="flex flex-wrap gap-4 text-sm text-[#E7C766]">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#C9A227]"></span>
                  <span><strong>60ml</strong> &mdash; Personal Care</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#C9A227]"></span>
                  <span><strong>120ml</strong> &mdash; Standard Pack</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#C9A227]"></span>
                  <span><strong>200ml</strong> &mdash; Kitchen & Value</span>
                </div>
              </div>
            </div>
            <div className="relative w-full aspect-square max-w-[460px] mx-auto bg-white/5">
              <Image
                src="/gulab_jal_sizes.jpg"
                alt="BGI Gulab Jal 60ml, 120ml, 200ml bottle sizes"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>

        {/* Product Cards with ML and All Details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {products.map((p, i) => (
            <div
              key={i}
              className="bg-white rounded-xl shadow-md border border-[#C9A227]/20 flex flex-col overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Top Tag Bar */}
              <div className="flex items-center justify-between px-5 py-3 bg-[#FFF8E7] border-b border-[#C9A227]/15">
                <span className="text-[11px] font-semibold tracking-wide text-[#241A12]">
                  {p.badge}
                </span>
                <span className="bg-[#241A12] text-[#C9A227] text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  {p.volume}
                </span>
              </div>

              {/* Image Container - Full Aspect Square so nothing is cropped */}
              <div className="relative w-full aspect-square bg-white overflow-hidden group">
                <Image
                  src={p.img}
                  alt={`${p.name} ${p.volume}`}
                  fill
                  className="object-contain group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Card Body */}
              <div className="p-6 md:p-8 flex flex-col flex-grow">
                <div className="flex items-baseline justify-between mb-2">
                  <h3 className="text-2xl font-serif text-[#241A12]">{p.name}</h3>
                  <span className="text-xl font-bold text-[#C9A227]">{p.volume}</span>
                </div>
                
                <p className="text-xs uppercase tracking-wider text-gray-500 font-semibold mb-3">
                  Ideal for: {p.idealFor}
                </p>

                <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                  {p.desc}
                </p>

                {/* Feature Bullet Points */}
                <div className="space-y-2.5 mb-8 border-t border-b border-gray-100 py-4">
                  {p.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-gray-700">
                      <Check size={16} className="text-[#C9A227] flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="mt-auto flex flex-col gap-3">
                  <Link
                    href={`/contact?inquiry=${encodeURIComponent(`${p.name} (${p.volume})`)}`}
                    className="w-full py-3 bg-[#050505] text-[#C9A227] font-semibold text-xs uppercase tracking-widest text-center rounded-sm hover:bg-[#C9A227] hover:text-black transition-colors"
                  >
                    Inquire / Order {p.volume}
                  </Link>
                  <Link
                    href="/gulab-jal"
                    className="w-full py-2.5 border border-gray-300 text-gray-700 font-medium text-xs uppercase tracking-widest text-center rounded-sm hover:border-[#241A12] hover:text-[#241A12] transition-colors"
                  >
                    View Specifications
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quality & Safety Highlights */}
        <div className="bg-white rounded-2xl p-8 md:p-12 border border-[#C9A227]/20 shadow-sm mb-20">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl font-serif text-[#241A12] mb-3">
              Certified Purity in Every Pack
            </h2>
            <p className="text-sm text-gray-600">
              Formulated strictly under standard manufacturing practices with complete purity assurance.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, index) => (
              <div key={index} className="p-6 bg-[#FFF8E7]/50 rounded-xl border border-[#C9A227]/10 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-[#F8E5E7] flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h4 className="font-serif text-lg text-[#241A12] mb-2">{item.title}</h4>
                <p className="text-xs text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Size Guide Table */}
        <div className="bg-white rounded-xl p-8 border border-[#C9A227]/20 shadow-sm overflow-x-auto">
          <h3 className="text-2xl font-serif text-[#241A12] mb-6 text-center">
            Which Size Is Right For You?
          </h3>
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-[#FFF8E7] text-[#241A12] font-serif uppercase tracking-wider text-xs">
              <tr>
                <th className="p-4">Volume (ML)</th>
                <th className="p-4">Primary Use</th>
                <th className="p-4">Portability</th>
                <th className="p-4">Recommended For</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="p-4 font-bold text-[#C9A227] font-serif text-base">60 ML</td>
                <td className="p-4">Handbag, travel mist, face refresh, trial</td>
                <td className="p-4">High (fits anywhere)</td>
                <td className="p-4">Individuals, daily office & commute, starter pack</td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="p-4 font-bold text-[#C9A227] font-serif text-base">120 ML</td>
                <td className="p-4">Daily vanity skincare, facial masks, household beverages</td>
                <td className="p-4">Moderate</td>
                <td className="p-4">Everyday household ritual, skincare enthusiasts</td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="p-4 font-bold text-[#C9A227] font-serif text-base">200 ML</td>
                <td className="p-4">Mughlai Biryani, Kheer, festive sweets & desserts, catering</td>
                <td className="p-4">Kitchen Shelf</td>
                <td className="p-4">Culinary chefs, festive sweets makers, families</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
