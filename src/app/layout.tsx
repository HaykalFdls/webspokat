import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Makloon Sepatu OEM/ODM | Mitra Produksi Sepatu Pria",
  description:
    "Mitra makloon sepatu pria untuk brand lokal, distro, dan pengadaan. Kembangkan desain, buat sampel, lalu produksi dengan teliti dan presisi.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}