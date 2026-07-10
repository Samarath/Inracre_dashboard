import React from "react";
import { ChevronRight } from "lucide-react";
import styles from "./Header.module.scss";
import avtar from "../assets/Active.png";

// Define the shape of our dynamic breadcrumb
export interface BreadcrumbItem {
  label: string;
  isLink?: boolean;
  onClick?: () => void;
}

interface HeaderProps {
  breadcrumbs: BreadcrumbItem[];
}

const Header = ({ breadcrumbs }: HeaderProps) => {
  return (
    <header className={styles.header}>
      <div className={styles.breadcrumbs}>
        {breadcrumbs.map((crumb, index) => (
          <React.Fragment key={index}>
            <span
              className={crumb.isLink ? styles.linkText : styles.currentPage}
              onClick={crumb.onClick}
            >
              {crumb.label}
            </span>

            {/* Add chevron if it's not the last item */}
            {index < breadcrumbs.length - 1 && (
              <ChevronRight className={styles.separator} />
            )}
          </React.Fragment>
        ))}
      </div>

      <div className={styles.profileWidget}>
        <div className={styles.textGroup}>
          <span className={styles.name}>John Doe</span>
          <span className={styles.role}>Admin</span>
        </div>
        <div className={styles.avatarWrapper}>
          <img className={styles.avatar} src={avtar} alt="img" />
          <div className={styles.statusDot}></div>
        </div>
      </div>
    </header>
  );
};

export default Header;
