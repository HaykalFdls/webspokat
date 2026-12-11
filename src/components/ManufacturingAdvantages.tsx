import { MANUFACTURING_ADVANTAGES } from "@/data/factoryData";
import styles from "@/styles/home.module.css";

export default function ManufacturingAdvantages() {
  return (
    <section className={styles.advantages} aria-labelledby="advantages-title">
      <div className={styles.sectionContainer}>
        <div className={styles.advantagesIntro}>
          <p className={styles.sectionEyebrow}>Cara kami membuat</p>
          <h2 id="advantages-title" className={styles.sectionTitle}>
            Ketelitian pengrajin.
            <br />
            Presisi proses industri.
          </h2>
          <p className={styles.sectionDescription}>
            Keahlian tangan berpadu dengan dukungan mesin press dan finishing
            terstandar untuk hasil yang rapi, kuat, dan konsisten.
          </p>
        </div>
        <div className={styles.advantageGrid}>
          {MANUFACTURING_ADVANTAGES.map((advantage) => (
            <article key={advantage.number} className={styles.advantageCard}>
              <span className={styles.advantageNumber}>{advantage.number}</span>
              <h3>{advantage.title}</h3>
              <p>{advantage.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
