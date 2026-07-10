import styles from "./DashboardWidgets.module.scss";
import user1 from "../../../assets/user1.png";
import user2 from "../../../assets/user2.png";

const CampaignActionsCard = () => {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <div>
          <h3>Campaign Actions</h3>
          <p>Execution stats & engagement signals</p>
        </div>
        <div className={styles.toggleGroup}>
          <button className={styles.active}>LinkedIn</button>
          <button>Email</button>
        </div>
      </div>

      <div className={styles.actionsGrid}>
        {/* Left Column */}
        <div className={styles.actionRow}>
          <span className={styles.actionLabel}>Remaining Leads:</span>
          <span className={styles.actionValue}>110</span>
        </div>
        <div className={styles.actionRow}>
          <span className={styles.actionLabel}>Profile Viewed:</span>
          <span className={styles.actionValue}>45</span>
        </div>

        <div className={styles.actionRow}>
          <span className={styles.actionLabel}>Follow-up message:</span>
          <span className={styles.actionValue}>10</span>
        </div>
        <div className={styles.actionRow}>
          <span className={styles.actionLabel}>Profile Followed:</span>
          <span className={styles.actionValue}>140</span>
        </div>

        <div className={styles.actionRow}>
          <span className={styles.actionLabel}>InMails Sent:</span>
          <span className={styles.actionValue}>20</span>
        </div>
        <div className={styles.actionRow}>
          <span className={styles.actionLabel}>Skills Endorsed:</span>
          <span className={styles.actionValue}>50</span>
        </div>

        <div className={styles.actionRow}>
          <span className={styles.actionLabel}>Emails:</span>
          <span className={styles.actionValue}>89</span>
        </div>
        <div className={styles.actionRow}>
          <span className={styles.actionLabel}>Comments Added:</span>
          <span className={styles.actionValue}>54</span>
        </div>
      </div>

      <div className={styles.teamFooter}>
        <span>Team:</span>
        <div className={styles.avatarGroup}>
          <img
            src={user1}
            style={{ width: "34px", height: "34px", marginLeft: "-10px" }}
            alt="Team 1"
          />
          <img
            src={user2}
            style={{ width: "34px", height: "34px", marginLeft: "-10px" }}
            alt="Team 2"
          />
          <img
            src={user1}
            style={{ width: "34px", height: "34px", marginLeft: "-10px" }}
            alt="Team 3"
          />
        </div>
      </div>
    </div>
  );
};

export default CampaignActionsCard;
