import { Rocket } from "lucide-react";
import Button from "../../components/common/Button";
import styles from "./StatsStep.module.scss";
import StatsImg from "../../assets/stats.png";
import { useNavigate } from "react-router-dom";

const StatsStep = () => {
  const navigate = useNavigate();

  const handleLaunch = () => {
    navigate("/campaigns/tech-founder");
  };

  return (
    <div className={styles.container}>
      {/* 
        Replace this src with the path to your downloaded image. 
        e.g., src="/images/empty-stats.svg" if placed in the public folder 
      */}
      <img
        src={StatsImg}
        alt="No Stats Illustration"
        className={styles.illustration}
      />

      <h2 className={styles.title}>No Stats Yet</h2>

      <p className={styles.subtitle}>
        Once Campaign is launched, Statistics will be shown here.
      </p>

      <Button
        onClick={handleLaunch}
        style={{ padding: "0.6rem 1.25rem" }}
        variant="Nor"
      >
        <Rocket size={16} style={{ marginRight: "0.5rem" }} />
        Launch Campaign
      </Button>
    </div>
  );
};

export default StatsStep;
