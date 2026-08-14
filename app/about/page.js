import Image from "next/image";

export default function About() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#FFF8E7] text-[#050505]">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <h1 className="text-4xl md:text-5xl font-serif text-[#C9A227] mb-8 border-b border-[#C9A227]/30 pb-4">About B.G.I.</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-lg leading-relaxed text-gray-700 mb-6">
              BAUHARE GROUP OF INDUSTRIES (B.G.I.) is a manufacturing enterprise dedicated to creating premium quality products inspired by the timeless traditions of Indian botanical care.
            </p>
            <p className="text-lg leading-relaxed text-gray-700">
              Our commitment to quality, presentation, and the pure essence of our ingredients makes our products a simple, yet luxurious addition to your everyday rituals.
            </p>
          </div>
          <div className="relative h-96 w-full rounded-sm overflow-hidden shadow-2xl">
            <Image 
              src="/about_scene.jpg"
              alt="About B.G.I."
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
