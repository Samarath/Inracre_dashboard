import { Clock, Trash2, Plus } from "lucide-react";
import styles from "./SettingsStep.module.scss";

const SendingWindowCard = () => {
  return (
    <div className={styles.inputGroup}>
      <label>Sending Window</label>
      <div className={styles.helpText}>Define when the campaign runs</div>

      <div className={styles.card} style={{ marginTop: "0.25rem" }}>
        <select defaultValue="USA Outreach Time">
          <option value="USA Outreach Time">USA Outreach Time</option>
          <option value="Custom">Custom</option>
        </select>

        <div className={styles.daySelector}>
          <button className={`${styles.dayBtn} ${styles.active}`}>MON</button>
          <button className={`${styles.dayBtn} ${styles.active}`}>TUE</button>
          <button className={`${styles.dayBtn} ${styles.active}`}>WED</button>
          <button className={`${styles.dayBtn} ${styles.active}`}>THU</button>
          <button className={styles.dayBtn}>FRI</button>
          <button className={`${styles.dayBtn} ${styles.active}`}>SAT</button>
          <button className={styles.dayBtn}>SUN</button>
          <button className={styles.deleteBtn}>
            <Trash2 size={16} />
          </button>
        </div>

        <div className={styles.timeRow}>
          <div className={`${styles.inputGroup} ${styles.timeInput}`}>
            <Clock size={16} />
            <input type="text" defaultValue="11:30 AM - 04:00 PM" />
          </div>
          <div className={styles.inputGroup}>
            <input type="text" defaultValue="USA Timezone" />
          </div>
        </div>

        <div>
          <button className={styles.addWindowBtn}>
            <Plus size={16} /> Add New Window
          </button>
        </div>
      </div>
    </div>
  );
};

export default SendingWindowCard;
