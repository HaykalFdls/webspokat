import Image from "next/image";
import { CLIENT_LOGOS } from "@/data/factoryData";
import styles from "@/styles/home.module.css";

const wordmarkStyles = {
  donatello: styles.wordmarkDonatello,
  elizabeth: styles.wordmarkElizabeth,
  yongki: styles.wordmarkYongki,
  rajaEmas: styles.wordmarkRajaEmas,
  catenzo: styles.wordmarkCatenzo,
  triset: styles.wordmarkTriset,
  hospital: styles.wordmarkHospital,
};

function ClientLogo({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div className={styles.clientMarqueeGroup} aria-hidden={duplicate}>
      {CLIENT_LOGOS.map((logo) => (
        <div
          className={styles.clientLogoBox}
          key={logo.id}
          role={duplicate ? undefined : "img"}
          aria-label={duplicate ? undefined : logo.name}
          aria-hidden={duplicate}
        >
          {logo.hasImage ? (
            <Image
              src={logo.imagePath}
              alt={duplicate ? "" : logo.name}
              width={180}
              height={64}
              className={styles.clientLogoImage}
              aria-hidden={duplicate}
            />
          ) : logo.variant === "hospital" ? (
            <div className={`${styles.clientWordmark} ${wordmarkStyles.hospital}`}>
              <span className={styles.medicalMark} aria-hidden="true">+</span>
              <span className={styles.hospitalWordmark}>
                MITRA
                <small>Institusi Rumah Sakit</small>
              </span>
            </div>
          ) : (
            <span
              className={`${styles.clientWordmark} ${wordmarkStyles[logo.variant]}`}
              aria-hidden="true"
            >
              {logo.variant === "yongki" ? (
                <>
                  YONGKI
                  <small>KOMALADI</small>
                </>
              ) : logo.variant === "rajaEmas" ? (
                <>
                  RAJA
                  <small>EMAS</small>
                </>
              ) : (
                logo.name.toUpperCase()
              )}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

export default function OurClients() {
  return (
    <section id="mitra" className={styles.clientsSection}>
      <div className={styles.clientsHeader}>
        <h2 className={styles.clientsTitle}>
          DIPERCAYA OLEH BRAND &amp; INSTITUSI
        </h2>
      </div>
      <div
        className={styles.clientMarquee}
        role="region"
        aria-label="Logo klien dan mitra produksi"
      >
        <div className={styles.clientMarqueeTrack}>
          <ClientLogo />
          <ClientLogo duplicate />
        </div>
      </div>
    </section>
  );
}
