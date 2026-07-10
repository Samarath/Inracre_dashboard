import React from "react";
import { Check } from "lucide-react";
import styles from "./SelectionCard.module.scss";

interface SelectionCardProps {
  icon: React.ReactNode;
  title: string | React.ReactNode; // Allows for line breaks like in Figma
  description: string | React.ReactNode;
  isSelected: boolean;
  onClick: () => void;
}

const SelectionCard = ({
  icon,
  title,
  description,
  isSelected,
  onClick,
}: SelectionCardProps) => {
  return (
    <div
      className={`${styles.card} ${isSelected ? styles.selected : ""}`}
      onClick={onClick}
    >
      <div className={styles.iconWrapper}>{icon}</div>
      <div className={styles.title}>{title}</div>
      <div className={styles.description}>{description}</div>

      {isSelected && (
        <div className={styles.checkmark}>
          <Check size={12} strokeWidth={3} />
        </div>
      )}
    </div>
  );
};

export default SelectionCard;
