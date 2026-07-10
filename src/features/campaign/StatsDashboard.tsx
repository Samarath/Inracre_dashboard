import { Search, ListChecks, User, Settings, BarChart2 } from "lucide-react";
import CampaignStatusCard from "./widgets/CampaignStatusCard";
import ReplyAnalysisCard from "./widgets/ReplyAnalysisCard";
import CampaignOverviewCard from "./widgets/CampaignOverviewCard";
import CampaignActionsCard from "./widgets/CampaignActionsCard";
import ReplyPerformanceCard from "./widgets/ReplyPerformanceCard";
import RecentActivityCard from "./widgets/RecentActivityCard";
import StepperHeader from "../../components/common/StepperHeader"; // <-- Import Stepper
import styles from "./StatsDashboard.module.scss";

const StatsDashboard = () => {
  // Define the steps exactly as they are in AdvanceCampaign
  const wizardSteps = [
    { id: 1, label: "Define Target Audience", icon: <ListChecks size={18} /> },
    { id: 2, label: "Sender Profiles", icon: <User size={18} /> },
    { id: 3, label: "Settings", icon: <Settings size={18} /> },
    { id: 4, label: "Stats", icon: <BarChart2 size={18} /> },
  ];

  return (
    <div className={styles.dashboardContainer}>
      {/* 1. Add the Stepper right at the top, permanently set to Step 4 */}
      <StepperHeader steps={wizardSteps} currentStep={4} />

      {/* Top Toolbar */}
      <div className={styles.toolbar}>
        <select className={styles.dropdown}>
          <option>All</option>
          <option>Active</option>
          <option>Paused</option>
        </select>

        <div className={styles.searchBar}>
          <Search size={16} color="var(--text-secondary)" />
          <input type="text" placeholder="Search" />
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className={styles.mainGrid}>
        {/* Left Column (Wider) */}
        <div className={styles.leftColumn}>
          <CampaignStatusCard />
          <CampaignOverviewCard />

          <div className={styles.bottomSplit}>
            <CampaignActionsCard />
            <ReplyPerformanceCard />
          </div>
        </div>

        {/* Right Column (Narrower) */}
        <div className={styles.rightColumn}>
          <ReplyAnalysisCard />
          <RecentActivityCard />
        </div>
      </div>
    </div>
  );
};

export default StatsDashboard;
