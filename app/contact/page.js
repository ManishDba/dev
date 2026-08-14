export default function Contact() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#FFF8E7] text-[#050505]">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-serif text-[#C9A227] mb-8 text-center">Contact Us</h1>
        <div className="bg-white p-8 md:p-12 rounded-sm shadow-xl border border-[#C9A227]/20">
          <form className="flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input type="text" placeholder="Name" className="p-4 bg-gray-50 border border-gray-200 focus:outline-none focus:border-[#C9A227]" />
              <input type="email" placeholder="Email" className="p-4 bg-gray-50 border border-gray-200 focus:outline-none focus:border-[#C9A227]" />
            </div>
            <input type="tel" placeholder="Phone" className="p-4 bg-gray-50 border border-gray-200 focus:outline-none focus:border-[#C9A227]" />
            <textarea placeholder="Your Message" rows="5" className="p-4 bg-gray-50 border border-gray-200 focus:outline-none focus:border-[#C9A227]"></textarea>
            <button type="submit" className="bg-[#050505] text-[#C9A227] py-4 font-semibold uppercase tracking-widest hover:bg-[#C9A227] hover:text-black transition-colors">
              Send Enquiry
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
