import { useState } from "react";
import { useNavigate } from "react-router-dom";
import WorkflowModal from "./WorkflowModal";
import CampaignListing from "./CampaignListing";
import styles from "./StatsDashboard.module.scss";
import EmptyDashboard from "./EmptyDashboard";
import { resetWizard } from "../../store/campaignWizardSlice";
import { useDispatch } from "react-redux";

const CampaignDashboard = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  // Toggle this to false to see the empty state!
  const hasCampaigns = true;

  const handleNextSteps = (mode: "advanced" | "standard") => {
    setIsModalOpen(false);
    if (mode === "advanced") {
      dispatch(resetWizard());
      navigate("/campaigns/advanced-setup");
    }
  };

  return (
    <div className={styles.dashboardContainer}>
      {hasCampaigns ? (
        <CampaignListing
          onNewCampaign={() => setIsModalOpen(true)}
          onViewAnalytics={() => navigate("/campaigns/tech-founder")}
        />
      ) : (
        <EmptyDashboard onNewCampaign={() => setIsModalOpen(true)} />
      )}

      <WorkflowModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onNext={handleNextSteps}
      />
    </div>
  );
};

export default CampaignDashboard;
