import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, AlertCircle, Utensils, Sparkles, ShieldCheck, Heart } from "lucide-react";

export default function GulabJal() {
  const culinaryUses = [
    { title: "Sweet Dishes & Desserts", desc: "Gulab Jamun, Rasgulla, Jalebi, Halwa, Malpua & Barfi." },
    { title: "Mughlai Dishes & Biryani", desc: "Imparts an authentic royal aroma to dum biryani & rich curries." },
    { title: "Beverages, Milk & Shakes", desc: "Refreshing rose milk, badam shake, falooda, and rose syrups." },
    { title: "Kheer & Bengali Sweets", desc: "Classic traditional touch to rice kheer, payasam & rasmalai." },
    { title: "Ice Creams & Puddings", desc: "Delicate natural rose scent for gourmet desserts and custards." },
    { title: "Lassi & Yogurt Coolers", desc: "A soothing, cooling twist to midday lassi and sweet yogurt." },
  ];

  const packageSizes = [
    {
      ml: "60 ML",
      title: "Compact Travel Pack",
      desc: "Daily face misting, travel pouch, personal skincare ritual & tabletop use.",
      img: "/gulab_jal_60ml.jpg",
    },
    {
      ml: "120 ML",
      title: "Standard Family Pack",
      desc: "Daily beauty routine, household beverage mixing & routine culinary delight.",
      img: "/gulab_jal_features.jpg",
    },
    {
      ml: "200 ML",
      title: "Chef & Value Size",
      desc: "Grand feasts, Mughlai culinary specialties, festive sweets & desserts.",
      img: "/gulab_jal_sizes.jpg",
    },
  ];

  return (
    <div className="pt-28 pb-24 min-h-screen bg-[#FFF8E7] text-[#050505]">
      <div className="container mx-auto px-6 md:px-12">
        {/* Breadcrumb / Category */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#C9A227] font-serif tracking-[0.2em] uppercase text-xs md:text-sm font-semibold mb-3 block">
            Signature Floral Distillate
          </span>
          <h1 className="text-4xl md:text-6xl font-serif text-[#241A12] mb-6">
            BGI Gulab Jal (Pure Rose Water)
          </h1>
          <p className="text-gray-700 text-lg leading-relaxed">
            100% Pure & Natural floral distillate prepared from carefully selected fresh roses.
            Pure, fragrant, chemical-free, and versatile — available in <strong>60ml, 120ml, and 200ml</strong> bottles.
          </p>
        </div>

        {/* Hero Section with Sizes Image */}
        <div className="bg-white rounded-2xl border border-[#C9A227]/20 shadow-lg overflow-hidden mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center">
            <div className="relative h-[400px] md:h-[500px] w-full bg-[#F8E5E7]">
              <Image
                src="/gulab_jal_sizes.jpg"
                alt="BGI Gulab Jal Pure Rose Water in 120ml, 200ml, 60ml"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute top-4 left-4 bg-black/80 text-[#FFF8E7] text-xs font-serif uppercase tracking-widest px-3 py-1.5 rounded-full backdrop-blur-sm border border-[#C9A227]/40">
                100% Pure & Natural
              </div>
            </div>

            <div className="p-8 md:p-14 flex flex-col justify-center">
              <span className="text-[#C9A227] font-semibold text-xs uppercase tracking-widest mb-2">
                Available in 3 Bottle Sizes
              </span>
              <h2 className="text-3xl md:text-4xl font-serif text-[#241A12] mb-6">
                Bottled For Every Need
              </h2>
              <p className="text-gray-700 text-base leading-relaxed mb-8">
                Rose water is a premium floral distillate made from carefully selected roses. Its delicate aroma and refreshing taste make it ideal for desserts, sweets, beverages, lassi, falooda, and traditional recipes as well as rejuvenating skincare.
              </p>

              {/* Size Selector Cards */}
              <div className="grid grid-cols-3 gap-3 mb-8">
                {packageSizes.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-[#FFF8E7] rounded-lg border border-[#C9A227]/30 text-center"
                  >
                    <span className="block font-serif font-bold text-lg text-[#241A12]">
                      {item.ml}
                    </span>
                    <span className="text-[11px] text-gray-600 block mt-1 line-clamp-1">
                      {item.title}
                    </span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/products"
                  className="bg-[#241A12] text-[#FFF8E7] px-8 py-3.5 text-center font-semibold text-xs uppercase tracking-widest rounded-sm hover:bg-[#C9A227] hover:text-black transition-colors"
                >
                  View All Products & Sizes
                </Link>
                <Link
                  href="/contact"
                  className="border border-[#241A12] text-[#241A12] px-8 py-3.5 text-center font-semibold text-xs uppercase tracking-widest rounded-sm hover:bg-[#241A12] hover:text-[#FFF8E7] transition-colors"
                >
                  Direct Inquiry / Order
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: The Most Used For Cooking & Beverages (Image 3) */}
        <div className="mb-20">
          <div className="bg-[#241A12] text-[#FFF8E7] rounded-2xl overflow-hidden shadow-xl border border-[#C9A227]/30 grid grid-cols-1 lg:grid-cols-2 items-center">
            <div className="order-2 lg:order-1 p-8 md:p-14">
              <span className="text-[#C9A227] text-xs font-bold uppercase tracking-widest mb-2 block">
                Authentic Flavor & Aroma
              </span>
              <h2 className="text-3xl md:text-4xl font-serif text-[#FFF8E7] mb-6">
                The Most Used For Cooking & Beverages
              </h2>
              <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-8">
                Rose water is a quintessential element of traditional Indian cooking and beverage crafting. Add a touch of natural freshness and authentic floral note to every dish:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {culinaryUses.map((use, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-[#C9A227] flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="text-sm font-semibold text-[#FFF8E7]">{use.title}</h4>
                      <p className="text-xs text-gray-400 leading-normal">{use.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="order-1 lg:order-2 relative h-[380px] md:h-[500px] w-full">
              <Image
                src="/gulab_jal_culinary.jpg"
                alt="BGI Gulab Jal for Cooking and Beverages"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Benefits, Directions, Caution & Note (Image 1 & 2) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {/* Card 1: Benefits & Uses */}
          <div className="bg-white rounded-xl p-8 border border-[#C9A227]/20 shadow-sm flex flex-col">
            <div className="w-12 h-12 rounded-full bg-[#F8E5E7] flex items-center justify-center mb-6">
              <Sparkles className="text-[#C9A227]" size={24} />
            </div>
            <h3 className="text-2xl font-serif text-[#241A12] mb-4">Key Benefits</h3>
            <p className="text-sm text-gray-700 leading-relaxed mb-6">
              Rose water is a premium floral distillate made from carefully selected roses. Its delicate aroma and refreshing taste make it ideal for desserts, sweets, beverages, lassi, falooda, and traditional recipes.
            </p>
            <p className="text-sm text-gray-700 leading-relaxed mt-auto">
              Add a touch of natural freshness and authentic rose flavor to your culinary dishes and personal wellness daily.
            </p>
          </div>

          {/* Card 2: Direction to Use */}
          <div className="bg-white rounded-xl p-8 border border-[#C9A227]/20 shadow-sm flex flex-col">
            <div className="w-12 h-12 rounded-full bg-[#F8E5E7] flex items-center justify-center mb-6">
              <Utensils className="text-[#C9A227]" size={24} />
            </div>
            <h3 className="text-2xl font-serif text-[#241A12] mb-4">Direction to Use</h3>
            <p className="text-sm text-gray-700 leading-relaxed mb-4">
              <strong>Culinary & Beverages:</strong> Add a few drops or teaspoon to taste in sweet dishes, desserts, beverages, Mughlai dishes, biryani, milk & shakes, ice creams, puddings, kheer, Bengali sweets, yogurt, and sharbat.
            </p>
            <p className="text-sm text-gray-700 leading-relaxed mt-auto">
              <strong>Skincare & Refreshment:</strong> Mist directly onto face or apply with a cotton pad to cleanse, hydrate, and soothe tired skin naturally.
            </p>
          </div>

          {/* Card 3: Storage, Note & Caution */}
          <div className="bg-white rounded-xl p-8 border border-[#C9A227]/20 shadow-sm flex flex-col">
            <div className="w-12 h-12 rounded-full bg-[#F8E5E7] flex items-center justify-center mb-6">
              <ShieldCheck className="text-[#C9A227]" size={24} />
            </div>
            <h3 className="text-2xl font-serif text-[#241A12] mb-4">Storage & Note</h3>
            <div className="space-y-4 text-sm text-gray-700">
              <div>
                <strong>Storage Instructions:</strong>
                <p className="text-xs text-gray-600 mt-1">
                  Store in a cool & dry place. Keep away from direct sunlight. Keep cap tightly closed after use.
                </p>
              </div>
              <div>
                <strong>Quality Assurance Note:</strong>
                <p className="text-xs text-gray-600 mt-1">
                  Free from alcohol, artificial fragrance & colours, phthalates, parabens, and other harmful chemicals.
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs text-amber-800 bg-amber-50 p-3 rounded-lg border border-amber-200">
                <AlertCircle size={16} className="flex-shrink-0" />
                <span>Caution: Keep out of reach of children.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Section 4: Specifications & Highlights Gallery */}
        <div className="bg-[#F8E5E7] rounded-2xl p-8 md:p-14 border border-[#C9A227]/20 shadow-sm">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="text-3xl font-serif text-[#241A12] mb-3">
              Pure Rose Water Specifications
            </h3>
            <p className="text-sm text-gray-700">
              Manufactured with strict quality controls under Bauhare Group of Industries (B.G.I.).
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="p-6 bg-white/80 rounded-xl">
              <span className="block text-xs uppercase text-gray-500 font-semibold mb-1">Available Volumes</span>
              <strong className="text-xl font-serif text-[#241A12]">60ml, 120ml, 200ml</strong>
            </div>
            <div className="p-6 bg-white/80 rounded-xl">
              <span className="block text-xs uppercase text-gray-500 font-semibold mb-1">Purity Level</span>
              <strong className="text-xl font-serif text-[#241A12]">100% Pure & Natural</strong>
            </div>
            <div className="p-6 bg-white/80 rounded-xl">
              <span className="block text-xs uppercase text-gray-500 font-semibold mb-1">Chemicals & Parabens</span>
              <strong className="text-xl font-serif text-[#241A12]">0% Added Chemicals</strong>
            </div>
            <div className="p-6 bg-white/80 rounded-xl">
              <span className="block text-xs uppercase text-gray-500 font-semibold mb-1">Applications</span>
              <strong className="text-xl font-serif text-[#241A12]">Cooking & Skincare</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
