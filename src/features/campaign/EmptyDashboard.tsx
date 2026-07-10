import Button from "../../components/common/Button";
import styles from "./EmptyDashboard.module.scss";
import EmptyImg from "../../assets/blank.png";

interface EmptyDashboardProps {
  onNewCampaign: () => void;
}

const EmptyDashboard = ({ onNewCampaign }: EmptyDashboardProps) => {
  return (
    <div className={styles.container}>
      {/* Centered Illustration */}
      <img
        src={EmptyImg}
        alt="No Campaigns Yet"
        className={styles.illustration}
      />

      {/* Button exactly as shown in Figma */}
      <Button onClick={onNewCampaign} style={{ padding: "0.6rem 2rem" }}>
        New Campaign
      </Button>
    </div>
  );
};

export default EmptyDashboard;
