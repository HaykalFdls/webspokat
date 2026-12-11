import { PRODUCTION_WORKFLOW } from "@/data/factoryData";
import styles from "@/styles/home.module.css";

export default function ProductionWorkflow() {
  return (
    <section id="alur" className={styles.workflow}>
      <div className={styles.sectionContainer}>
        <div className={styles.workflowHeading}>
          <p className={styles.sectionEyebrow}>Alur kerja makloon</p>
          <h2 className={styles.sectionTitle}>
            Jelas dari brief
            <br />
            sampai pengiriman.
          </h2>
          <p className={styles.sectionDescription}>
            Anda tahu apa yang perlu disiapkan dan kapan proses berlanjut ke
            tahap berikutnya.
          </p>
        </div>
        <ol className={styles.workflowList}>
          {PRODUCTION_WORKFLOW.map((step) => (
            <li key={step.number} className={styles.workflowStep}>
              <span className={styles.workflowNumber}>{step.number}</span>
              <div className={styles.workflowStepCopy}>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
              <span className={styles.workflowMarker} aria-hidden="true" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
