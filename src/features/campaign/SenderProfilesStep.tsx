import { useState } from "react";
import { useDispatch } from "react-redux";
import { Search, Plus } from "lucide-react";
import { setStep } from "../../store/campaignWizardSlice";
import Button from "../../components/common/Button";
import styles from "./SenderProfilesStep.module.scss";
// import user1 from "../../assets/user1.png";

const SenderProfilesStep = () => {
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState<"linkedin" | "email">("linkedin");

  return (
    <div className={styles.container}>
      {/* Custom Tabs */}
      <div className={styles.tabsWrapper}>
        <button
          className={`${styles.tab} ${activeTab === "linkedin" ? styles.active : ""}`}
          onClick={() => setActiveTab("linkedin")}
        >
          LinkedIn Profile
        </button>
        <button
          className={`${styles.tab} ${activeTab === "email" ? styles.active : ""}`}
          onClick={() => setActiveTab("email")}
        >
          Email Accounts
        </button>
      </div>

      {/* Main Card */}
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <div className={styles.titleGroup}>
            <div className={styles.titleRow}>
              {/* Raw Header SVG */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="19"
                height="19"
                fill="none"
                viewBox="0 0 19 19"
              >
                <path
                  fill="currentColor"
                  d="M17.575 0H1.425A1.425 1.425 0 0 0 0 1.425v16.15A1.425 1.425 0 0 0 1.425 19h16.15A1.425 1.425 0 0 0 19 17.575V1.425A1.425 1.425 0 0 0 17.575 0M5.7 16.15H2.85V7.6H5.7zM4.275 5.938a1.663 1.663 0 1 1 1.71-1.663 1.69 1.69 0 0 1-1.71 1.662M16.15 16.15H13.3v-4.503c0-1.349-.57-1.834-1.311-1.834a1.653 1.653 0 0 0-1.539 1.768.6.6 0 0 0 0 .133v4.436H7.6V7.6h2.755v1.235a2.96 2.96 0 0 1 2.565-1.33c1.473 0 3.192.817 3.192 3.477z"
                ></path>
              </svg>
              LinkedIn Profile
            </div>
            <p>
              Pick which LinkedIn profiles you want to use for this campaign.
            </p>
          </div>
          <Button
            style={{ padding: "8px 16px", fontSize: "0.75rem" }}
            variant="Nor"
          >
            <Plus size={14} style={{ marginRight: "6px" }} /> Add Account
          </Button>
        </div>

        <div className={styles.toolbar}>
          <div className={styles.showRows}>
            Show
            <select>
              <option>10</option>
              <option>20</option>
            </select>
          </div>
          <div className={styles.searchBar}>
            <Search size={14} color="var(--text-secondary)" />
            <input type="text" placeholder="Search" />
          </div>
        </div>

        {/* Static Data Table */}
        <div className={styles.table}>
          <div className={styles.tableHeader}>
            <div className={styles.checkboxCell}>
              <input type="checkbox" />
            </div>
            <div>Name</div>
            <div>Health</div>
            <div>Daily Limits</div>
            <div>Account Type</div>
            <div>Status</div>
          </div>

          <div className={styles.tableRow}>
            <div className={styles.checkboxCell}>
              <input type="checkbox" />
            </div>
            <div className={styles.nameCell}>
              <div className={styles.avatar}>
                <img
                  src="https://i.pravatar.cc/150?img=33"
                  alt="Edgar Jones"
                  style={{ borderRadius: "50%", width: "100%", height: "auto" }}
                />
              </div>
              <div className={styles.info}>
                <strong>Edgar Jones</strong>
                <span>1,250 connections</span>
              </div>
            </div>
            <div className={styles.healthCell}>
              <svg viewBox="0 0 36 36">
                <circle
                  cx="18"
                  cy="18"
                  r="16"
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="3"
                />
                <circle
                  cx="18"
                  cy="18"
                  r="16"
                  fill="none"
                  stroke="#F97316"
                  strokeWidth="3"
                  strokeDasharray="100"
                  strokeDashoffset="28"
                />
              </svg>
              72
            </div>
            <div className={styles.limitsCell}>
              <span className={styles.limitBadge}>Invites: 40 / day</span>
            </div>
            <div className={styles.typeCell}>
              <div className={styles.inGold}>
                {/* Raw Gold SVG */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  fill="none"
                  viewBox="0 0 19 19"
                >
                  <path
                    fill="currentColor"
                    d="M17.575 0H1.425A1.425 1.425 0 0 0 0 1.425v16.15A1.425 1.425 0 0 0 1.425 19h16.15A1.425 1.425 0 0 0 19 17.575V1.425A1.425 1.425 0 0 0 17.575 0M5.7 16.15H2.85V7.6H5.7zM4.275 5.938a1.663 1.663 0 1 1 1.71-1.663 1.69 1.69 0 0 1-1.71 1.662M16.15 16.15H13.3v-4.503c0-1.349-.57-1.834-1.311-1.834a1.653 1.653 0 0 0-1.539 1.768.6.6 0 0 0 0 .133v4.436H7.6V7.6h2.755v1.235a2.96 2.96 0 0 1 2.565-1.33c1.473 0 3.192.817 3.192 3.477z"
                  ></path>
                </svg>
              </div>
              Premium
            </div>
            <div className={styles.statusCell}>
              <span className={styles.statusPill}>Connected</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Navigation */}
      <div className={styles.footer}>
        <button className={styles.prevBtn} onClick={() => dispatch(setStep(1))}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            fill="none"
            viewBox="0 0 14 14"
          >
            <path
              stroke="#3666EE"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.094"
              d="M6.104 2.625h3.282a3.281 3.281 0 1 1 0 6.563H1"
            ></path>
            <path
              stroke="#3666EE"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.094"
              d="M3.188 7S1 8.611 1 9.188c0 .576 2.188 2.187 2.188 2.187"
            ></path>
          </svg>{" "}
          Previous
        </button>
        <Button onClick={() => dispatch(setStep(3))} variant="Nor">
          Submit
        </Button>
      </div>
    </div>
  );
};

export default SenderProfilesStep;
