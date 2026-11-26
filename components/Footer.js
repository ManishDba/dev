import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050505] text-[#FFF8E7] pt-16 pb-8 border-t border-[#C9A227]/20">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand Section */}
        <div className="col-span-1 md:col-span-1 flex flex-col items-start gap-4">
          <div className="flex flex-col">
            <Image src="/logo.jpg" alt="B.G.I. Logo" width={100} height={100} className="w-20 h-20 md:w-24 md:h-24 object-contain" />
          </div>
          <p className="text-sm text-gray-400 leading-relaxed max-w-xs mt-2">
            Premium Indian Gulab Jal and traditional botanical care crafted for modern rituals of freshness.
          </p>
        </div>

        {/* Links Section 1 */}
        <div className="flex flex-col gap-4">
          <h4 className="text-[#C9A227] font-serif tracking-widest uppercase text-sm mb-2">
            Explore
          </h4>
          <Link href="/" className="text-gray-400 hover:text-[#C9A227] text-sm transition-colors">Home</Link>
          <Link href="/about" className="text-gray-400 hover:text-[#C9A227] text-sm transition-colors">About Us</Link>
          <Link href="/gulab-jal" className="text-gray-400 hover:text-[#C9A227] text-sm transition-colors">Gulab Jal</Link>
          <Link href="/products" className="text-gray-400 hover:text-[#C9A227] text-sm transition-colors">Products</Link>
        </div>

        {/* Links Section 2 */}
        <div className="flex flex-col gap-4">
          <h4 className="text-[#C9A227] font-serif tracking-widest uppercase text-sm mb-2">
            Information
          </h4>
          <Link href="/quality" className="text-gray-400 hover:text-[#C9A227] text-sm transition-colors">Quality & Manufacturing</Link>
          <Link href="/contact" className="text-gray-400 hover:text-[#C9A227] text-sm transition-colors">Contact Us</Link>
          <Link href="/privacy-policy" className="text-gray-400 hover:text-[#C9A227] text-sm transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="text-gray-400 hover:text-[#C9A227] text-sm transition-colors">Terms & Conditions</Link>
        </div>

        {/* Social & Contact */}
        <div className="flex flex-col gap-4">
          <h4 className="text-[#C9A227] font-serif tracking-widest uppercase text-sm mb-2">
            Connect
          </h4>
          <a
            href="tel:+919870828413"
            className="flex items-center gap-2 text-gray-300 hover:text-[#C9A227] text-sm transition-colors"
          >
            <Phone size={16} className="text-[#C9A227]" />
            <span>+91 9870828413</span>
          </a>
          <div className="flex gap-4 mb-4 mt-2">
            <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:text-black hover:bg-[#C9A227] hover:border-[#C9A227] transition-all text-xs font-semibold">
              IG
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:text-black hover:bg-[#C9A227] hover:border-[#C9A227] transition-all text-xs font-semibold">
              FB
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:text-black hover:bg-[#C9A227] hover:border-[#C9A227] transition-all text-xs font-semibold">
              YT
            </a>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-gray-500 tracking-wide">
          &copy; {currentYear} Bauhare Group of Industries. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
