import Link from "next/link";

export default function PrivacyPolicy() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#FFF8E7] text-[#050505]">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <span className="text-[#C9A227] font-serif tracking-[0.2em] uppercase text-xs md:text-sm font-semibold mb-3 block">
          Bauhare Group of Industries (B.G.I.)
        </span>
        <h1 className="text-4xl md:text-5xl font-serif text-[#241A12] mb-4 border-b border-[#C9A227]/30 pb-4">
          Privacy Policy
        </h1>
        <p className="text-sm text-gray-600 mb-10">
          Effective Date: {new Date().getFullYear()} &bull; Applies to B.G.I. Gulab Jal (Pure Rose Water &mdash; 60 ml, 120 ml &amp; 200 ml)
        </p>

        <div className="bg-white p-8 md:p-12 rounded-xl shadow-sm border border-[#C9A227]/20 space-y-8 text-gray-700 leading-relaxed text-sm md:text-base">
          <section>
            <h2 className="text-xl font-serif text-[#241A12] mb-3">1. Overview</h2>
            <p>
              Bauhare Group of Industries (&ldquo;B.G.I.&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) is committed to protecting the privacy of customers, retailers, and visitors who explore or inquire about our products, including <strong>B.G.I. Gulab Jal (Pure Rose Water)</strong> in <strong>60 ml, 120 ml, and 200 ml</strong> packaging.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif text-[#241A12] mb-3">2. Information We Collect</h2>
            <p className="mb-3">
              When you contact us through our website enquiry form, telephone, or WhatsApp regarding retail or bulk orders of B.G.I. Gulab Jal, we may collect:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-gray-700">
              <li>Your name and business/store name (for wholesale or distribution inquiries).</li>
              <li>Contact details such as phone number and email address.</li>
              <li>Product preferences, including requested pack sizes (60 ml, 120 ml, or 200 ml) and quantity.</li>
              <li>Delivery address or city details shared voluntarily for order fulfillment.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-serif text-[#241A12] mb-3">3. How We Use Your Information</h2>
            <ul className="list-disc pl-6 space-y-1.5 text-gray-700">
              <li>To respond to product inquiries, pricing requests, and bulk supply questions.</li>
              <li>To process, coordinate, and deliver orders for B.G.I. Gulab Jal bottles.</li>
              <li>To provide customer support regarding product usage, storage, or batch quality.</li>
              <li>To improve our product range and customer service experience.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-serif text-[#241A12] mb-3">4. Data Protection &amp; Third-Party Sharing</h2>
            <p>
              We do not sell, rent, or trade your personal contact information to third parties. Your details are used strictly by B.G.I. to fulfill your inquiries and orders, or when required by applicable Indian law.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif text-[#241A12] mb-3">5. Contact Us</h2>
            <p className="mb-3">
              If you have any questions about this Privacy Policy or how your inquiry data is handled, please reach out to us:
            </p>
            <div className="bg-[#FFF8E7] p-5 rounded-lg border border-[#C9A227]/30 text-sm">
              <p className="font-semibold text-[#241A12]">Bauhare Group of Industries (B.G.I.)</p>
              <p className="mt-1">
                Phone / WhatsApp:{" "}
                <a href="tel:+919870828413" className="text-[#C9A227] font-semibold hover:underline">
                  +91 9870828413
                </a>
              </p>
              <p className="mt-1">
                Website:{" "}
                <Link href="/contact" className="text-[#C9A227] font-semibold hover:underline">
                  Contact Us Page
                </Link>
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
