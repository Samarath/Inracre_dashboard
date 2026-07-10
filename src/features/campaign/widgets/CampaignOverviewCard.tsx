import { Info } from "lucide-react";
import styles from "./DashboardWidgets.module.scss";

const CampaignOverviewCard = () => {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <h3>Campaign Overview</h3>
        <div className={styles.toggleGroup}>
          <button className={styles.active}>LinkedIn</button>
          <button>Email</button>
        </div>
      </div>

      <div className={styles.chartContainer}>
        {/* Bar 1 */}
        <div className={styles.barColumn}>
          <div className={styles.barHeaderInfo}>
            <div className={styles.barLabel}>New Leads</div>
            <div className={styles.barValueGroup}>
              <span className={styles.barNumber}>1,628</span>
            </div>
          </div>
          <div
            className={styles.barFill}
            style={{ height: "65%", backgroundColor: "#6E56CF" }}
          ></div>
        </div>

        {/* Bar 2 */}
        <div className={styles.barColumn}>
          <div className={styles.barHeaderInfo}>
            <div className={styles.barLabel}>
              Invites Sent <Info size={12} />
            </div>
            <div className={styles.barValueGroup}>
              <span className={styles.barNumber}>988</span>
              <span
                className={styles.barPercent}
                style={{ color: "#059669", background: "#D1FAE5" }}
              >
                61%
              </span>
            </div>
          </div>
          <div
            className={styles.barFill}
            style={{ height: "40%", backgroundColor: "#94A3B8" }}
          ></div>
        </div>

        {/* Bar 3 */}
        <div className={styles.barColumn}>
          <div className={styles.barHeaderInfo}>
            <div className={styles.barLabel}>
              Invites Accepted <Info size={12} />
            </div>
            <div className={styles.barValueGroup}>
              <span className={styles.barNumber}>507</span>
              <span className={styles.barPercent}>49%</span>
            </div>
          </div>
          <div
            className={styles.barFill}
            style={{ height: "25%", backgroundColor: "#BDE3D0" }}
          ></div>
        </div>

        {/* Bar 4 */}
        <div className={styles.barColumn}>
          <div className={styles.barHeaderInfo}>
            <div className={styles.barLabel}>Messages Sent</div>
            <div className={styles.barValueGroup}>
              <span className={styles.barNumber}>460</span>
              <span
                className={styles.barPercent}
                style={{ color: "#059669", background: "#D1FAE5" }}
              >
                91%
              </span>
            </div>
          </div>
          <div
            className={styles.barFill}
            style={{ height: "35%", backgroundColor: "#D9F0B3" }}
          ></div>
        </div>

        {/* Bar 5 */}
        <div className={styles.barColumn}>
          <div className={styles.barHeaderInfo}>
            <div className={styles.barLabel}>
              Replies <Info size={12} />
            </div>
            <div className={styles.barValueGroup}>
              <span className={styles.barNumber}>202</span>
              <span className={styles.barPercent}>44%</span>
            </div>
          </div>
          <div
            className={styles.barFill}
            style={{ height: "15%", backgroundColor: "#D4E9C8" }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default CampaignOverviewCard;
