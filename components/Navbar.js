"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Gulab Jal", href: "/gulab-jal" },
    { name: "Products", href: "/products" },
    { name: "Quality", href: "/quality" },
    { name: "Contact", href: "/contact" },
  ];

  const useDarkText = isScrolled || !isHomePage;

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md border-b border-[#C9A227]/30 py-3 shadow-lg"
          : isHomePage
          ? "bg-transparent py-5"
          : "bg-[#FFF8E7]/90 backdrop-blur-sm border-b border-[#C9A227]/15 py-4"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex flex-col items-center justify-center">
          <Image src="/logo.jpg" alt="B.G.I. Logo" width={80} height={80} className="w-16 h-16 md:w-20 md:h-20 object-contain" priority />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-sm font-medium tracking-wide transition-colors ${
                useDarkText ? "text-[#050505] hover:text-[#C9A227]" : "text-white hover:text-[#C9A227]"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/products"
            className={`border border-[#C9A227] px-6 py-2 rounded-sm font-medium transition-all ${
              useDarkText
                ? "bg-[#C9A227] text-black hover:bg-[#050505] hover:text-[#C9A227]"
                : "text-[#C9A227] hover:bg-[#C9A227] hover:text-black"
            }`}
          >
            Shop Now
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-[#C9A227]"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#050505] border-t border-[#C9A227]/20 shadow-2xl flex flex-col py-6 px-6 gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-gray-300 hover:text-[#C9A227] text-lg tracking-wide border-b border-gray-800 pb-2"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/products"
            onClick={() => setMobileMenuOpen(false)}
            className="bg-[#C9A227] text-black text-center px-6 py-3 mt-2 rounded-sm font-semibold tracking-wide"
          >
            Shop Now
          </Link>
        </div>
      )}
    </header>
  );
}
