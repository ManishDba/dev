import { Phone, MapPin, Clock, MessageCircle } from "lucide-react";

export default function Contact() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#FFF8E7] text-[#050505]">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <div className="text-center mb-12">
          <span className="text-[#C9A227] font-serif tracking-[0.2em] uppercase text-xs md:text-sm font-semibold mb-3 block">
            Get In Touch
          </span>
          <h1 className="text-4xl md:text-5xl font-serif text-[#241A12] mb-4">
            Contact Us
          </h1>
          <p className="text-gray-600 max-w-xl mx-auto text-sm md:text-base">
            For bulk orders, retail inquiries, or questions about B.G.I. Gulab Jal (60ml, 120ml &amp; 200ml), reach out to us directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Details Card */}
          <div className="bg-[#241A12] text-[#FFF8E7] p-8 rounded-xl shadow-xl border border-[#C9A227]/30 flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-serif text-[#C9A227] mb-6">
                Direct Contact
              </h2>
              <div className="space-y-6">
                <a
                  href="tel:+919870828413"
                  className="flex items-start gap-4 group"
                >
                  <div className="w-10 h-10 rounded-full bg-[#C9A227]/15 border border-[#C9A227]/40 flex items-center justify-center flex-shrink-0 group-hover:bg-[#C9A227] group-hover:text-black transition-colors">
                    <Phone size={18} className="text-[#C9A227] group-hover:text-black" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-gray-400 block">
                      Phone / Order Line
                    </span>
                    <span className="text-lg font-semibold text-[#FFF8E7] group-hover:text-[#C9A227] transition-colors">
                      +91 9870828413
                    </span>
                  </div>
                </a>

                <a
                  href="https://wa.me/919870828413"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 group"
                >
                  <div className="w-10 h-10 rounded-full bg-[#C9A227]/15 border border-[#C9A227]/40 flex items-center justify-center flex-shrink-0 group-hover:bg-[#C9A227] group-hover:text-black transition-colors">
                    <MessageCircle size={18} className="text-[#C9A227] group-hover:text-black" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-gray-400 block">
                      WhatsApp
                    </span>
                    <span className="text-base font-medium text-[#FFF8E7] group-hover:text-[#C9A227] transition-colors">
                      Chat on +91 9870828413
                    </span>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#C9A227]/15 border border-[#C9A227]/40 flex items-center justify-center flex-shrink-0">
                    <MapPin size={18} className="text-[#C9A227]" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-gray-400 block">
                      Enterprise
                    </span>
                    <span className="text-sm text-gray-200 leading-relaxed">
                      Bauhare Group of Industries (B.G.I.), India
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#C9A227]/15 border border-[#C9A227]/40 flex items-center justify-center flex-shrink-0">
                    <Clock size={18} className="text-[#C9A227]" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-gray-400 block">
                      Available Sizes
                    </span>
                    <span className="text-sm text-gray-200">
                      60 ml &bull; 120 ml &bull; 200 ml
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#C9A227]/20">
              <a
                href="tel:+919870828413"
                className="w-full py-3 bg-[#C9A227] text-black font-semibold text-xs uppercase tracking-widest text-center rounded-sm hover:bg-[#E7C766] transition-colors block"
              >
                Call 9870828413 Now
              </a>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-2 bg-white p-8 md:p-12 rounded-xl shadow-xl border border-[#C9A227]/20">
            <h2 className="text-2xl font-serif text-[#241A12] mb-6">
              Send an Enquiry
            </h2>
            <form className="flex flex-col gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="Name"
                  className="p-4 bg-gray-50 border border-gray-200 rounded-sm focus:outline-none focus:border-[#C9A227]"
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="p-4 bg-gray-50 border border-gray-200 rounded-sm focus:outline-none focus:border-[#C9A227]"
                />
              </div>
              <input
                type="tel"
                placeholder="Phone"
                className="p-4 bg-gray-50 border border-gray-200 rounded-sm focus:outline-none focus:border-[#C9A227]"
              />
              <textarea
                placeholder="Your Message (mention 60ml, 120ml, or 200ml quantity if ordering)"
                rows="5"
                className="p-4 bg-gray-50 border border-gray-200 rounded-sm focus:outline-none focus:border-[#C9A227]"
              ></textarea>
              <button
                type="submit"
                className="bg-[#050505] text-[#C9A227] py-4 font-semibold uppercase tracking-widest rounded-sm hover:bg-[#C9A227] hover:text-black transition-colors"
              >
                Send Enquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
