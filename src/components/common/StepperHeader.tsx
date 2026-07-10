import React from "react";
import { ChevronRight } from "lucide-react";
import styles from "./StepperHeader.module.scss";

export interface StepConfig {
  id: number;
  label: string;
  icon: React.ReactNode;
}

interface StepperHeaderProps {
  steps: StepConfig[];
  currentStep: number;
}

const StepperHeader = ({ steps, currentStep }: StepperHeaderProps) => {
  return (
    <div className={styles.stepperCard}>
      <div className={styles.stepList}>
        {steps.map((step, index) => {
          const isActive = step.id === currentStep;
          const isCompleted = step.id < currentStep; // Check if we already passed this step

          return (
            <React.Fragment key={step.id}>
              <div className={styles.stepItem}>
                <div
                  className={`${styles.iconBox} ${isActive ? styles.active : ""} ${isCompleted ? styles.completed : ""}`}
                >
                  {step.icon}
                </div>
                <span
                  className={`${styles.label} ${isActive ? styles.active : ""} ${isCompleted ? styles.completed : ""}`}
                >
                  {step.label}
                </span>
              </div>

              {index < steps.length - 1 && (
                <div className={styles.separator}>
                  <ChevronRight size={16} />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default StepperHeader;
