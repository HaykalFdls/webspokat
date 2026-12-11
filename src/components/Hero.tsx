import { ArrowDown, ArrowRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import styles from "@/styles/home.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <p className={styles.heroEyebrow}>
            <span className={styles.eyebrowLine} />
            Mitra makloon sepatu pria dan wanita · OEM / ODM
          </p>
          <h1 className={styles.heroTitle}>
            Punya desain sepatu?
            <br />
            <span>Kami bantu jadi produk.</span>
          </h1>
          <p className={styles.heroDescription}>
            Dari referensi pertama hingga siap diproduksi massal. Kami membantu
            pemilik brand lokal, distro, dan tim pengadaan membuat sepatu
            custom—dimulai dari sampel yang bisa Anda review.
          </p>
          <div className={styles.heroActions}>
            <Link href="#order" className={styles.buttonPrimary}>
              Buat sampel / minta PO
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link href="#portfolio" className={styles.buttonSecondary}>
              Lihat hasil produksi
              <ArrowDown size={16} aria-hidden="true" />
            </Link>
          </div>
          <ul className={styles.heroHighlights}>
            <li><Check size={15} aria-hidden="true" /> Hand-lasted oleh pengrajin berpengalaman</li>
            <li><Check size={15} aria-hidden="true" /> Fleksibel untuk model dan kuantitas menengah</li>
          </ul>
        </div>

        <div className={styles.heroVisual}>
          <div className={styles.heroImageFrame}>
            <Image
              src="/images/service-boot.svg"
              alt="Ilustrasi placeholder sepatu boots hasil makloon"
              width={720}
              height={500}
              priority
              className={styles.heroImage}
            />
            <div className={styles.heroImageTag}>
              <span className={styles.statusDot} />
              SAMPLE DEVELOPMENT
            </div>
          </div>
          <div className={styles.heroNote}>
            <span className={styles.heroNoteNumber}>01</span>
            <span>
              <strong>Mulai dari sampel</strong>
              <small>Review bentuk, material, dan detail sebelum produksi.</small>
            </span>
          </div>
          <span className={styles.heroSideLabel}>DIBUAT DENGAN PRESISI</span>
        </div>
      </div>
      <div className={styles.heroBottomLine} />
    </section>
  );
}
