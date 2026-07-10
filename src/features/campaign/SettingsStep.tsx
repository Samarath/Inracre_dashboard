import { useDispatch } from "react-redux";
import { setStep } from "../../store/campaignWizardSlice";
import Button from "../../components/common/Button";
import SendingWindowCard from "./SendingWindowCard";
import AIAssistCard from "./AIAssistCard";
import IntegrationPanel from "./IntegrationPanel";
import styles from "./SettingsStep.module.scss";

const SettingsStep = () => {
  const dispatch = useDispatch();

  return (
    <div className={styles.container}>
      {/* Campaign Name */}
      <div className={styles.inputGroup}>
        <label>Campaign name</label>
        <input type="text" defaultValue="New Outreach Campaign" />
      </div>

      {/* Grid Layout for Window & AI */}
      <div className={styles.grid2Col}>
        <SendingWindowCard />
        <AIAssistCard />
      </div>

      {/* Integrations */}
      <IntegrationPanel />

      {/* Footer Navigation */}
      <div className={styles.footerArea}>
        <div className={styles.footerText}>
          If a lead answers your invite, message, or InMail, we stop sending
          further steps automatically. <a href="#">Learn more</a>
        </div>

        <div className={styles.btnGroup}>
          <button
            className={styles.prevBtn}
            onClick={() => dispatch(setStep(2))} // Go back to Sender Profiles
          >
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

          <Button onClick={() => dispatch(setStep(4))} variant="Nor">
            Next
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SettingsStep;
