import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata = {
  title: "B.G.I. – Premium Gulab Jal | Bauhare Group of Industries",
  description: "Discover B.G.I. Gulab Jal, a premium rose-water experience inspired by the timeless beauty of Indian roses and crafted by Bauhare Group of Industries.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
