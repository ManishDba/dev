import Link from "next/link";

export default function Terms() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#FFF8E7] text-[#050505]">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <span className="text-[#C9A227] font-serif tracking-[0.2em] uppercase text-xs md:text-sm font-semibold mb-3 block">
          Bauhare Group of Industries (B.G.I.)
        </span>
        <h1 className="text-4xl md:text-5xl font-serif text-[#241A12] mb-4 border-b border-[#C9A227]/30 pb-4">
          Terms &amp; Conditions
        </h1>
        <p className="text-sm text-gray-600 mb-10">
          Applicable to B.G.I. Gulab Jal (Pure Rose Water &mdash; 60 ml, 120 ml &amp; 200 ml)
        </p>

        <div className="bg-white p-8 md:p-12 rounded-xl shadow-sm border border-[#C9A227]/20 space-y-8 text-gray-700 leading-relaxed text-sm md:text-base">
          <section>
            <h2 className="text-xl font-serif text-[#241A12] mb-3">1. Product Specifications</h2>
            <p>
              <strong>B.G.I. Gulab Jal (Pure Rose Water)</strong> is manufactured by Bauhare Group of Industries as a 100% pure and natural floral distillate available in <strong>60 ml, 120 ml, and 200 ml</strong> bottles. Our formulation is free from alcohol, artificial fragrance &amp; colours, phthalates, parabens, and added chemicals.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif text-[#241A12] mb-3">2. Intended Use (Culinary &amp; Personal Care)</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>
                <strong>Cooking &amp; Beverages:</strong> Ideal for flavouring sweet dishes, desserts, beverages, Mughlai dishes, biryani, milk &amp; shakes, lassi, falooda, ice creams, puddings, kheer, Bengali sweets, and yogurt.
              </li>
              <li>
                <strong>Skincare &amp; External Use:</strong> Suitable as a gentle, refreshing rose water mist or skin toner. Users with sensitive skin or specific allergies are advised to perform a small patch test before regular application.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-serif text-[#241A12] mb-3">3. Storage &amp; Safety Guidelines</h2>
            <ul className="list-disc pl-6 space-y-1.5 text-gray-700">
              <li>Store in a cool &amp; dry place.</li>
              <li>Keep away from direct sunlight.</li>
              <li>Keep the bottle cap tightly closed after every use to preserve natural aroma and freshness.</li>
              <li><strong>Caution:</strong> Keep out of reach of children.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-serif text-[#241A12] mb-3">4. Orders, Pricing &amp; Availability</h2>
            <p>
              All product inquiries, retail orders, and bulk/wholesale dispatches for 60 ml, 120 ml, and 200 ml packs are subject to stock availability and confirmation by B.G.I. Pricing and shipping terms are communicated directly upon inquiry via{" "}
              <a href="tel:+919870828413" className="text-[#C9A227] font-semibold hover:underline">
                +91 9870828413
              </a>{" "}
              or our{" "}
              <Link href="/contact" className="text-[#C9A227] font-semibold hover:underline">
                Contact Us
              </Link>{" "}
              page.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif text-[#241A12] mb-3">5. Intellectual Property</h2>
            <p>
              All B.G.I. brand names, crest logos, bottle label designs, and product photographs displayed on this website are the property of Bauhare Group of Industries and may not be reproduced or misused without prior written permission.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif text-[#241A12] mb-3">6. Contact &amp; Support</h2>
            <div className="bg-[#FFF8E7] p-5 rounded-lg border border-[#C9A227]/30 text-sm">
              <p className="font-semibold text-[#241A12]">Bauhare Group of Industries (B.G.I.)</p>
              <p className="mt-1">
                Phone / WhatsApp:{" "}
                <a href="tel:+919870828413" className="text-[#C9A227] font-semibold hover:underline">
                  +91 9870828413
                </a>
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
