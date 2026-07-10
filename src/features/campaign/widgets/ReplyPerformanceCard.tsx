import styles from "./DashboardWidgets.module.scss";

const ReplyPerformanceCard = () => {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <div>
          <h3>Reply Performance</h3>
          <p>Top reply channel</p>
        </div>
      </div>

      <div className={styles.perfRow}>
        <div className={styles.perfHeader}>
          <span className={styles.perfLabel}>Follow-up</span>
          <span className={styles.perfValue} style={{ color: "#3B82F6" }}>
            80%
          </span>
        </div>
        <div className={styles.perfTrack}>
          <div
            className={styles.perfFill}
            style={{ width: "80%", backgroundColor: "#3B82F6" }}
          />
        </div>
      </div>

      <div className={styles.perfRow}>
        <div className={styles.perfHeader}>
          <span className={styles.perfLabel}>InMail</span>
          <span className={styles.perfValue} style={{ color: "#10B981" }}>
            32%
          </span>
        </div>
        <div className={styles.perfTrack}>
          <div
            className={styles.perfFill}
            style={{ width: "32%", backgroundColor: "#10B981" }}
          />
        </div>
      </div>

      <div className={styles.perfRow}>
        <div className={styles.perfHeader}>
          <span className={styles.perfLabel}>Email</span>
          <span className={styles.perfValue} style={{ color: "#EF4444" }}>
            11%
          </span>
        </div>
        <div className={styles.perfTrack}>
          <div
            className={styles.perfFill}
            style={{ width: "11%", backgroundColor: "#EF4444" }}
          />
        </div>
      </div>

      <div className={styles.perfRow}>
        <div className={styles.perfHeader}>
          <span className={styles.perfLabel}>Connection Message</span>
          <span className={styles.perfValue} style={{ color: "#3B82F6" }}>
            79%
          </span>
        </div>
        <div className={styles.perfTrack}>
          <div
            className={styles.perfFill}
            style={{ width: "79%", backgroundColor: "#3B82F6" }}
          />
        </div>
      </div>
    </div>
  );
};

export default ReplyPerformanceCard;
