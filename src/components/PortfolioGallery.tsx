import ProductCatalog from "@/components/ProductCatalog";
import styles from "@/styles/home.module.css";

export default function PortfolioGallery() {
  return (
    <section id="portfolio" className={styles.portfolio}>
      <div className={styles.sectionContainer}>
        <div className={styles.sectionHeadingRow}>
          <div>
            <p className={styles.sectionEyebrow}>Koleksi produksi</p>
            <h2 className={styles.sectionTitle}>Katalog Produk Sepatu</h2>
          </div>
          <p className={styles.sectionDescription}>
            Temukan model yang sesuai kebutuhan. Geser foto untuk melihat
            detail, pilih warna, lalu mulai konsultasi untuk pesanan Anda.
          </p>
        </div>
        <ProductCatalog />
      </div>
    </section>
  );
}
