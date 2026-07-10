import React from "react";
import Sidebar from "./Sidebar";
import Header, { type BreadcrumbItem } from "./Header";
import styles from "./DashboardLayout.module.scss";

interface LayoutProps {
  children: React.ReactNode;
  breadcrumbs: BreadcrumbItem[]; // New prop added here
}

const DashboardLayout = ({ children, breadcrumbs }: LayoutProps) => {
  return (
    <div className={styles.layoutContainer}>
      <aside className={styles.sidebarWrapper}>
        <Sidebar />
      </aside>
      <main className={styles.mainContent}>
        <Header breadcrumbs={breadcrumbs} /> {/* Passing it down */}
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;
