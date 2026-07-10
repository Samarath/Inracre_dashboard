import { useEffect } from "react";
import { useSelector } from "react-redux";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  useNavigate,
  Navigate,
} from "react-router-dom";
import { type RootState } from "./store/store";
import DashboardLayout from "./layout/DashboardLayout";
import CampaignDashboard from "./features/campaign/CampaignDashboard"; // Your existing file!
import AdvanceCampaign from "./features/campaign/AdvanceCampaign";
import StatsDashboard from "./features/campaign/StatsDashboard";

// We create a wrapper component inside the Router so we can use hooks like useLocation
const AppContent = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Dynamically build the breadcrumbs based on the actual URL Route!
  const getBreadcrumbs = () => {
    if (location.pathname.includes("/advanced-setup")) {
      return [
        {
          label: "Campaign",
          isLink: true,
          onClick: () => navigate("/campaigns"),
        },
        { label: "Advance Campaign", isLink: false },
      ];
    }
    if (location.pathname.includes("/tech-founder")) {
      return [
        {
          label: "Campaign",
          isLink: true,
          onClick: () => navigate("/campaigns"),
        },
        { label: "Tech Founder", isLink: false },
      ];
    }
    // Default dashboard breadcrumb
    return [{ label: "Campaign", isLink: false }];
  };

  return (
    <DashboardLayout breadcrumbs={getBreadcrumbs()}>
      <Routes>
        {/* Redirect root to campaigns */}
        <Route path="/" element={<Navigate to="/campaigns" replace />} />

        {/* 1. Main Dashboard (Empty State) */}
        <Route path="/campaigns" element={<CampaignDashboard />} />

        {/* 2. Advanced Wizard Setup */}
        <Route path="/campaigns/advanced-setup" element={<AdvanceCampaign />} />

        {/* 3. Launched Campaign Stats Dashboard */}
        <Route path="/campaigns/tech-founder" element={<StatsDashboard />} />
      </Routes>
    </DashboardLayout>
  );
};

function App() {
  const theme = useSelector((state: RootState) => state.ui.theme);

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
  }, [theme]);

  // Wrap the entire app in the Router provider
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
