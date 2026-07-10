import { useSelector } from "react-redux";
import { ListChecks, User, Settings, BarChart2 } from "lucide-react";
import type { RootState } from "../../store/store";
import StepperHeader from "../../components/common/StepperHeader";
import TargetAudienceStep from "./TargetAudienceStep";
import styles from "./AdvanceCampaign.module.scss";
import SenderProfilesStep from "./SenderProfilesStep";
import SettingsStep from "./SettingsStep";
import StatsStep from "./StatsStep";

const AdvanceCampaign = () => {
  const currentStep = useSelector(
    (state: RootState) => state.campaignWizard.currentStep,
  );

  const wizardSteps = [
    { id: 1, label: "Define Target Audience", icon: <ListChecks size={18} /> },
    { id: 2, label: "Sender Profiles", icon: <User size={18} /> },
    { id: 3, label: "Settings", icon: <Settings size={18} /> },
    { id: 4, label: "Stats", icon: <BarChart2 size={18} /> },
  ];

  return (
    <div className={styles.campaignContainer}>
      <StepperHeader steps={wizardSteps} currentStep={currentStep} />

      <div className={styles.stepContentArea}>
        {/* Switch statement to display the right view based on Redux state */}
        {currentStep === 1 && <TargetAudienceStep />}
        {currentStep === 2 && <SenderProfilesStep />}
        {currentStep === 3 && <SettingsStep />}
        {currentStep === 4 && <StatsStep />}
      </div>
    </div>
  );
};

export default AdvanceCampaign;
