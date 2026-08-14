import Image from "next/image";

export default function BrandStory() {
  return (
    <section className="py-24 bg-[#FFF8E7] text-[#050505]">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="order-2 md:order-1 relative h-[500px] w-full rounded-sm overflow-hidden shadow-2xl">
          <Image
            src="/about_scene.jpg"
            alt="Traditional Indian Botanical Preparation"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#241A12]/40 to-transparent"></div>
        </div>
        <div className="order-1 md:order-2 flex flex-col items-start text-left">
          <span className="text-[#C9A227] font-serif tracking-widest uppercase text-sm mb-4">Our Heritage</span>
          <h2 className="text-4xl md:text-5xl font-serif leading-tight mb-8">
            Rooted in Tradition. <br />
            <span className="text-[#241A12]">Crafted for Today.</span>
          </h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            B.G.I. is a manufacturing enterprise focused on creating quality products inspired by traditional Indian ingredients and modern manufacturing standards. 
          </p>
          <p className="text-gray-700 leading-relaxed mb-10">
            We meticulously blend the time-honored secrets of Indian botanical care with contemporary elegance, ensuring every drop reflects our commitment to excellence.
          </p>
          <a href="/about" className="text-[#C9A227] font-semibold tracking-wider uppercase border-b-2 border-[#C9A227] pb-1 hover:text-[#241A12] hover:border-[#241A12] transition-colors">
            Know Our Story
          </a>
        </div>
      </div>
    </section>
  );
}
