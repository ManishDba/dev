export default function ProcessTimeline() {
  const steps = [
    { num: "01", title: "Select", desc: "Carefully selected rose-inspired ingredients" },
    { num: "02", title: "Prepare", desc: "Careful preparation and processing" },
    { num: "03", title: "Quality Check", desc: "Attention to consistency and quality" },
    { num: "04", title: "Pack", desc: "Prepared for a premium customer experience" },
  ];

  return (
    <section className="py-24 bg-[#FFF8E7]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <span className="text-[#C9A227] font-serif tracking-widest uppercase text-sm mb-4 block">The Process</span>
          <h2 className="text-4xl md:text-5xl font-serif text-[#241A12]">Crafted With Care</h2>
        </div>

        <div className="flex flex-col md:flex-row justify-between relative max-w-5xl mx-auto gap-12 md:gap-4">
          {/* Desktop Connecting Line */}
          <div className="hidden md:block absolute top-8 left-10 right-10 h-[1px] bg-[#C9A227]/30 z-0"></div>

          {steps.map((step, index) => (
            <div key={index} className="relative z-10 flex flex-col md:items-center items-start text-left md:text-center w-full md:w-1/4">
              <div className="w-16 h-16 rounded-full bg-[#F8E5E7] border border-[#C9A227]/40 flex items-center justify-center text-[#241A12] font-serif text-xl mb-6 shadow-sm">
                {step.num}
              </div>
              <h3 className="text-xl font-serif text-[#C9A227] mb-3">{step.title}</h3>
              <p className="text-gray-600 text-sm max-w-[200px]">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
