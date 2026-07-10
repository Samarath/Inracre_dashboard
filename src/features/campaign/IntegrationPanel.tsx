import { Info } from "lucide-react";
import styles from "./SettingsStep.module.scss";

const IntegrationPanel = () => {
  return (
    <div className={styles.integrationPanel}>
      <div className={styles.integrationHeader}>
        <input
          type="checkbox"
          defaultChecked
          style={{ accentColor: "var(--primary-blue)" }}
        />
        Select events to trigger zapier
        <Info size={14} />
      </div>

      <div className={styles.integrationBody}>
        <div className={styles.checkboxGrid}>
          <label className={styles.checkboxItem}>
            <input type="checkbox" defaultChecked /> Response received
          </label>
          <label className={styles.checkboxItem}>
            <input type="checkbox" /> Invite sent
          </label>
          <label className={styles.checkboxItem}>
            <input type="checkbox" /> Invitation accepted
          </label>
          <label className={styles.checkboxItem}>
            <input type="checkbox" /> Invitation withdrawn
          </label>
          <label className={styles.checkboxItem}>
            <input type="checkbox" /> Followup Sent
          </label>
        </div>

        <div className={styles.worksWith}>
          Works With
          <div className={styles.logos}>
            <span>_zapier</span>
            <span className={styles.n8n}>∞ n8n</span>
            <span className={styles.webhook}>🔗 webhooks</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IntegrationPanel;
