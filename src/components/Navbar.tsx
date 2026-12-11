import Link from "next/link";
import styles from "@/styles/layout.module.css";

export default function Navbar() {
  return (
    <header className={styles.navbar}>
      <div className={styles.navContainer}>
        <Link href="/" className={styles.brand} aria-label="Makloon Sepatu, beranda">
          <span className={styles.brandMark} aria-hidden="true">M</span>
          <span className={styles.brandText}>
            <span className={styles.brandName}>MAKLOON SEPATU</span>
            <span className={styles.brandCaption}>OEM / ODM MANUFACTURING</span>
          </span>
        </Link>

        <nav className={styles.navLinks} aria-label="Navigasi utama">
          <Link href="#portfolio">Portofolio</Link>
          <Link href="#mitra">Mitra</Link>
          <Link href="#alur">Alur makloon</Link>
          <Link href="#order" className={styles.navCta}>
            Buat sampel
          </Link>
        </nav>
      </div>
    </header>
  );
}