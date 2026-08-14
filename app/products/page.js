import Image from "next/image";

export default function Products() {
  const products = [
    { name: "B.G.I. Premium Gulab Jal", desc: "Our signature rose water experience.", price: "Coming Soon", img: "/product_bottle.jpg" },
    { name: "B.G.I. Rose Water", desc: "Everyday freshness in a bottle.", price: "Coming Soon", img: "/product_bottle.jpg" },
    { name: "B.G.I. Rose Mist", desc: "A refreshing burst for on-the-go.", price: "Coming Soon", img: "/product_bottle.jpg" },
  ];

  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#FFF8E7] text-[#050505]">
      <div className="container mx-auto px-6 md:px-12">
        <h1 className="text-4xl md:text-5xl font-serif text-[#C9A227] mb-12 text-center">Our Collection</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {products.map((p, i) => (
            <div key={i} className="bg-white p-8 rounded-sm shadow-sm border border-[#C9A227]/20 flex flex-col items-center text-center overflow-hidden">
              <div className="relative w-full h-64 mb-6 rounded-sm overflow-hidden bg-[#F8E5E7]">
                <Image src={p.img} alt={p.name} fill className="object-cover hover:scale-110 transition-transform duration-500" />
              </div>
              <h3 className="text-xl font-serif mb-2">{p.name}</h3>
              <p className="text-sm text-gray-600 mb-6">{p.desc}</p>
              <div className="mt-auto flex flex-col items-center w-full">
                <span className="text-lg font-semibold text-[#C9A227] mb-4">{p.price}</span>
                <button className="w-full py-3 bg-[#050505] text-[#C9A227] font-semibold text-sm uppercase tracking-widest hover:bg-[#C9A227] hover:text-black transition-colors">
                  View Product
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
