import { useState } from "react";
import ModalWrapper from "../../components/modals/ModalWrapper";
import Button from "../../components/common/Button";
import styles from "./WorkflowModal.module.scss";
import box1 from "../../assets/box1.png";
import box2 from "../../assets/box2.png";

interface WorkflowModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNext: (mode: "advanced" | "standard") => void;
}

const WorkflowModal = ({ isOpen, onClose, onNext }: WorkflowModalProps) => {
  // Local state to track which card is clicked
  const [selectedMode, setSelectedMode] = useState<"advanced" | "standard">(
    "advanced",
  );

  return (
    <ModalWrapper
      title="Select Workflow Mode"
      subtitle="Choose how you want your campaign to behave"
      isOpen={isOpen}
      onClose={onClose}
    >
      <div className={styles.body}>
        {/* Advanced Workflow Option */}
        <div
          className={`${styles.optionCard} ${selectedMode === "advanced" ? styles.selected : ""}`}
          onClick={() => setSelectedMode("advanced")}
        >
          <div className={styles.leftContent}>
            <div
              className={`${styles.radioCircle} ${selectedMode === "advanced" ? styles.selected : ""}`}
            />
            <div className={styles.details}>
              <div className={styles.titleRow}>
                <h3>Advanced Workflow</h3>
                <span className={styles.badge}>Recommended</span>
              </div>
              <p className={styles.description}>
                Best for high-volume outreach
              </p>
              <ul className={styles.featureList}>
                <li>Conditional logic</li>
                <li>Multiple paths</li>
                <li>More control</li>
              </ul>
            </div>
          </div>
          <div className={styles.imagePlaceholder}>
            <img src={box2} alt="image" />
          </div>
        </div>

        {/* Standard Workflow Option */}
        <div
          className={`${styles.optionCard} ${selectedMode === "standard" ? styles.selected : ""}`}
          onClick={() => setSelectedMode("standard")}
        >
          <div className={styles.leftContent}>
            <div
              className={`${styles.radioCircle} ${selectedMode === "standard" ? styles.selected : ""}`}
            />
            <div className={styles.details}>
              <div className={styles.titleRow}>
                <h3>Standard Workflow</h3>
              </div>
              <p className={styles.description}>Best for beginners</p>
              <ul className={styles.featureList}>
                <li>Linear steps</li>
                <li>No conditions</li>
                <li>Easy Setup</li>
              </ul>
            </div>
          </div>
          <div className={styles.imagePlaceholder}>
            <img src={box1} alt="image" />
          </div>
        </div>
      </div>

      <div className={styles.footer}>
        <Button variant="secondary" onClick={onClose}>
          Close
        </Button>
        <Button variant="primary" onClick={() => onNext(selectedMode)}>
          Next
        </Button>
      </div>
    </ModalWrapper>
  );
};

export default WorkflowModal;
