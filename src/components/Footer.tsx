import Link from "next/link";
import { WHATSAPP_DESTINATION } from "@/data/factoryData";
import styles from "@/styles/layout.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerGrid}>
        <div className={styles.footerIntro}>
          <div className={styles.footerBrand}>
            <span className={styles.brandMark} aria-hidden="true">M</span>
            <span>Billfold03</span>
          </div>
          <p className={styles.footerText}>
            Partner OEM/ODM untuk pemilik brand lokal, distro, dan kebutuhan
            pengadaan sepatu pria dan wanita.
          </p>
        </div>

        <div>
          <h2 className={styles.footerTitle}>Jelajahi</h2>
          <nav className={styles.footerLinks} aria-label="Navigasi footer">
            <Link href="#katalog">Lini produk</Link>
            <Link href="#mitra">Mitra produksi</Link>
            <Link href="#alur">Alur kerja makloon</Link>
            <Link href="#order">Request sampel / PO</Link>
          </nav>
        </div>

        <div>
          <h2 className={styles.footerTitle}>Konsultasi langsung</h2>
          <p className={styles.footerText}>
            Punya desain atau referensi sepatu? Mulai diskusi dengan tim
            produksi kami melalui WhatsApp.
          </p>
          <a
            className={styles.footerWhatsApp}
            href={`https://wa.me/${WHATSAPP_DESTINATION}`}
            target="_blank"
            rel="noreferrer"
          >
            +62 812-0000-0000
          </a>
        </div>
      </div>

      <div className={styles.copyright}>
        © 2026 Makloon Sepatu. Mitra produksi sepatu OEM/ODM.
      </div>
    </footer>
  );
}