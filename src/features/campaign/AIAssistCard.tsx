import { Bot, MessageCircle, CornerDownRight } from "lucide-react";
import Button from "../../components/common/Button";
import styles from "./SettingsStep.module.scss";

const AIAssistCard = () => {
  return (
    <div className={styles.card} style={{ marginTop: "2.4rem" }}>
      <div className={styles.aiHeader}>
        <div className={styles.aiTitle}>
          <Bot size={20} color="var(--primary-blue)" />
          AI Assist <span>Optional</span>
        </div>
        <Button
          style={{ padding: "6px 16px", fontSize: "0.75rem" }}
          variant="Nor"
        >
          Train AI
        </Button>
      </div>
      <div className={styles.helpText} style={{ marginTop: "-0.75rem" }}>
        Define when the campaign runs
      </div>

      <div className={styles.toggleRow}>
        <div className={styles.toggleInfo}>
          <div className={styles.titleLine}>
            <MessageCircle size={16} color="var(--primary-blue)" />
            Auto message after reply detected
          </div>
          <p>AI auto-replies to leads who message you back</p>
        </div>
        <label className={styles.switch}>
          <input type="checkbox" />
          <span className={styles.slider}></span>
        </label>
      </div>

      <div className={styles.toggleRow}>
        <div className={styles.toggleInfo}>
          <div className={styles.titleLine}>
            <CornerDownRight size={16} color="var(--primary-blue)" />
            Auto handle leads after <input
              type="number"
              defaultValue={2}
            />{" "}
            Follow-ups
          </div>
          <p>AI takes over after two follow-ups.</p>
        </div>
        <label className={styles.switch}>
          <input type="checkbox" />
          <span className={styles.slider}></span>
        </label>
      </div>
    </div>
  );
};

export default AIAssistCard;
