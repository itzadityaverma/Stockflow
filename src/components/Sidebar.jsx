
import React from "react";
import { Icons } from "./Icons";
import styles from "./Sidebar.module.css";

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", Icon: Icons.Dashboard },
  { id: "products",  label: "Products",  Icon: Icons.Products  },
  { id: "settings",  label: "Settings",  Icon: Icons.Settings  },
];

export function Sidebar({ page, org, user, lowStockCount, onNavigate, onLogout }) {
  return (
    <nav className={styles.sidebar}>
      {/* Brand */}
      <div className={styles.header}>
        <Icons.Logo />
        <span className={styles.brand}>
          Stock<span className={styles.brandAccent}>Flow</span>
        </span>
      </div>

      {/* Org badge */}
      <div className={styles.orgBadge}>
        <div className={styles.orgLabel}>Organization</div>
        <div className={styles.orgName}>{org?.name ?? "—"}</div>
      </div>

      {/* Nav */}
      <div className={styles.nav}>
        {NAV_ITEMS.map(({ id, label, Icon }) => (
          <button
            key={id}
            className={`${styles.navItem} ${page === id ? styles.active : ""}`}
            onClick={() => onNavigate(id)}
          >
            <Icon />
            {label}
            {id === "dashboard" && lowStockCount > 0 && (
              <span className={styles.badge}>{lowStockCount}</span>
            )}
          </button>
        ))}
      </div>

      {/* Footer */}
      <div className={styles.footer}>
        <div className={styles.userCard}>
          <div className={styles.userLabel}>Signed in as</div>
          <div className={styles.userEmail}>{user?.email}</div>
        </div>
        <button className={styles.logoutBtn} onClick={onLogout}>
          <Icons.Logout />
          Sign out
        </button>
      </div>
    </nav>
  );
}
