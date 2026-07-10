import { Rocket, MessageSquare, Send, Pause, ExternalLink } from "lucide-react";
import styles from "./DashboardWidgets.module.scss";

const RecentActivityCard = () => {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <h3>Recent Campaign Activity</h3>
      </div>

      <div className={styles.timeline}>
        <div className={styles.timelineTrack} />

        <div className={styles.timelineItem}>
          <div
            className={styles.timelineIcon}
            style={{ backgroundColor: "#3B82F6" }}
          >
            <Rocket size={12} />
          </div>
          <div className={styles.timelineContent}>
            <span className={styles.time}>09:14 AM</span>
            <span className={styles.title}>Campaign started</span>
            <span className={styles.author}>
              by <a>Aman S.</a>
            </span>
          </div>
        </div>

        <div className={styles.timelineItem}>
          <div
            className={styles.timelineIcon}
            style={{ backgroundColor: "#8B5CF6" }}
          >
            <MessageSquare size={12} />
          </div>
          <div className={styles.timelineContent}>
            <span className={styles.time}>10:30 AM</span>
            <span className={styles.title}>Reply received</span>
            <span className={styles.author}>
              from <a>Suresh K.</a>
            </span>
          </div>
        </div>

        <div className={styles.timelineItem}>
          <div
            className={styles.timelineIcon}
            style={{ backgroundColor: "#EF4444" }}
          >
            <Send size={12} />
          </div>
          <div className={styles.timelineContent}>
            <span className={styles.time}>10:35 AM</span>
            <span className={styles.title}>Follow-up message sent</span>
            <span className={styles.author}>by System</span>
          </div>
        </div>

        <div className={styles.timelineItem}>
          <div className={`${styles.timelineIcon} ${styles.smallDot}`} />
          <div className={styles.timelineContent}>
            <span className={styles.time}>10:35 AM</span>
            <span className={styles.title}>Connection accepted</span>
            <span className={styles.author}>
              by <a>Suresh K.</a> (Prospect)
            </span>
          </div>
        </div>

        <div className={styles.timelineItem}>
          <div
            className={styles.timelineIcon}
            style={{ backgroundColor: "#F59E0B" }}
          >
            <Pause size={12} />
          </div>
          <div className={styles.timelineContent}>
            <span className={styles.time}>10:45 AM</span>
            <span className={styles.title}>Campaign paused</span>
            <span className={styles.author}>
              by <a>Aman S.</a>
            </span>
          </div>
        </div>
      </div>

      <a href="#" className={styles.activityLink}>
        <ExternalLink size={14} /> Open Activity Log
      </a>
    </div>
  );
};

export default RecentActivityCard;
