import { PARTNER_AUDIENCES } from "@/data/factoryData";
import styles from "@/styles/home.module.css";

export default function BrandPartners() {
  return (
    <section id="mitra" className={styles.partners}>
      <div className={styles.sectionContainer}>
        <div className={styles.partnersIntro}>
          <p className={styles.sectionEyebrow}>Dibuat untuk berbagai kebutuhan</p>
          <h2 className={styles.partnersTitle}>
            Partner produksi untuk brand dan organisasi yang ingin berkembang.
          </h2>
        </div>
        <div className={styles.partnerList}>
          {PARTNER_AUDIENCES.map((audience, index) => (
            <div key={audience} className={styles.partnerBadge}>
              <span className={styles.partnerIndex}>0{index + 1}</span>
              <span>{audience}</span>
            </div>
          ))}
        </div>
        <p className={styles.partnerDisclaimer}>
          Kategori mitra yang kami layani—bukan daftar logo atau klaim klien.
        </p>
      </div>
    </section>
  );
}
