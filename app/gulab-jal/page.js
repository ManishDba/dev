import Image from "next/image";

export default function GulabJal() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#F8E5E7] text-[#050505]">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl text-center">
        <h1 className="text-4xl md:text-5xl font-serif text-[#C9A227] mb-8">Premium Gulab Jal</h1>
        <p className="text-lg leading-relaxed text-gray-700 max-w-2xl mx-auto mb-12">
          Discover the pure, refreshing essence of our signature Gulab Jal. Carefully crafted for your daily freshness and beauty ritual.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12 items-center">
          <div className="relative h-[500px] w-full rounded-sm overflow-hidden shadow-2xl">
            <Image 
              src="/hero_roses.jpg"
              alt="Fresh Indian Roses"
              fill
              className="object-cover"
            />
          </div>
          <div className="w-64 h-80 bg-white/40 backdrop-blur-md rounded-t-full rounded-b-lg border border-white/60 shadow-xl mx-auto flex items-center justify-center">
            <div className="flex flex-col items-center">
               <span className="font-serif text-2xl text-[#241A12] border-b border-[#241A12] mb-2 pb-1">B.G.I.</span>
               <span className="text-xs uppercase tracking-widest text-[#241A12]/60">Pure Rose</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
