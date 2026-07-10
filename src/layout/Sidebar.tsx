import { useDispatch, useSelector } from "react-redux";
import { Megaphone, Sun, Moon, LogOut } from "lucide-react";
import type { RootState } from "../store/store";
import { setTheme } from "../store/uiSlice";
import styles from "./Sidebar.module.scss";
import sideIcon1 from "../assets/Isolation_Mode.png";
import sideIcon2 from "../assets/panel-right-close.png";
import { useState } from "react";
import WorkflowModal from "../features/campaign/WorkflowModal";
import { useNavigate } from "react-router-dom";
import { resetWizard } from "../store/campaignWizardSlice";
import avtar from "../assets/Active.png";

const Sidebar = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const theme = useSelector((state: RootState) => state.ui.theme);

  const handleNextSteps = (mode: "advanced" | "standard") => {
    setIsModalOpen(false);
    if (mode === "advanced") {
      dispatch(resetWizard());
      navigate("/campaigns/advanced-setup");
    }
  };

  return (
    <div className={styles.sidebar}>
      <div className={styles.topSection}>
        <div className={styles.logoContainer}>
          <div className={styles.logo}>
            {/* TODO: Replace this div with your downloaded Logo icon */}
            <img src={sideIcon1} alt="icon" />
            Frontend Task
          </div>
          {/* TODO: Replace this div with your downloaded Collapse icon */}
          <img src={sideIcon2} alt="icon" />
        </div>

        <nav>
          <div className={styles.navItem} onClick={() => setIsModalOpen(true)}>
            <Megaphone size={18} />
            Campaign
          </div>
        </nav>
      </div>

      <div className={styles.footer}>
        <div className={styles.profileCard}>
          <div className={styles.profileTop}>
            <div className={styles.userInfo}>
              <div className={styles.avatarWrapper}>
                {/* TODO: Add <img src="..." className={styles.avatar} /> here */}
                <img className={styles.avatar} src={avtar} alt="img" />
                <div className={styles.statusDot}></div>
              </div>
              <div className={styles.textGroup}>
                <span className={styles.name}>John Doe</span>
                <span className={styles.role}>Admin</span>
              </div>
            </div>
            <button className={styles.logoutBtn}>
              <LogOut size={18} />
            </button>
          </div>

          <div className={styles.emailSection}>
            <span className={styles.emailLabel}>Email</span>
            <span className={styles.emailAddress}>johndoe@gmail.com</span>
          </div>
        </div>

        <div className={styles.themeToggle}>
          <button
            className={theme === "light" ? styles.active : ""}
            onClick={() => dispatch(setTheme("light"))}
          >
            <Sun size={16} /> Light
          </button>
          <button
            className={theme === "dark" ? styles.active : ""}
            onClick={() => dispatch(setTheme("dark"))}
          >
            <Moon size={16} /> Dark
          </button>
        </div>
      </div>
      <WorkflowModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onNext={handleNextSteps}
      />
    </div>
  );
};

export default Sidebar;
