
import React, { useState } from "react";
import { Icons } from "../components/Icons";
import { DB } from "../utils/db";
import { toast } from "../hooks/useToast.jsx";
import styles from "./SettingsPage.module.css";

export function SettingsPage({ org, user, globalThreshold, onSave }) {
  const [thr,   setThr]   = useState(String(globalThreshold));
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    const val = parseInt(thr, 10);
    if (isNaN(val) || val < 0) {
      toast.error("Threshold must be a non-negative number.");
      return;
    }
    const existing = DB.get("sf_settings_" + org.id, {});
    DB.set("sf_settings_" + org.id, { ...existing, globalThreshold: val });
    onSave(val);
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
    toast.success("Settings saved.");
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Settings</h1>
          <p className={styles.pageSub}>Manage your workspace preferences.</p>
        </div>
      </div>

      <div className={styles.body}>
        <div className={styles.inner}>

          {/* Workspace section */}
          <Section title="Workspace">
            <SettingRow label="Organization" desc="Your organization name, set at signup.">
              <span className={styles.valueText}>{org.name}</span>
            </SettingRow>
            <SettingRow label="Account email" desc="Your login email address.">
              <span className={styles.valueTextMuted}>{user.email}</span>
            </SettingRow>
          </Section>

          {/* Inventory section */}
          <Section title="Inventory">
            <SettingRow
              label="Default low stock threshold"
              desc="Used when a product has no individual threshold set. Products at or below this count trigger a low stock alert."
            >
              <div className={styles.thrInput}>
                <input
                  className={styles.input}
                  type="number"
                  min="0"
                  value={thr}
                  onChange={(e) => setThr(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSave()}
                />
                <span className={styles.unit}>units</span>
              </div>
            </SettingRow>
            <div className={styles.saveRow}>
              <button className="btn btn-primary btn-sm" onClick={handleSave}>
                {saved ? <><Icons.Check /> Saved</> : "Save settings"}
              </button>
            </div>
          </Section>

          {/* About section */}
          <Section title="About">
            <div className={styles.aboutCard}>
              <div className={styles.aboutBrand}>
                <Icons.Logo />
                <div>
                  <div className={styles.aboutName}>
                    StockFlow <span style={{ color: "var(--accent)" }}>MVP</span>
                  </div>
                  <div className={styles.aboutVersion}>v0.1 · Phase 1 Build</div>
                </div>
              </div>
              <p className={styles.aboutDesc}>
                A lightweight multi-tenant inventory management system. Track products, monitor
                stock levels, and get instant low-stock alerts — all in one clean interface.
              </p>
            </div>
          </Section>

        </div>
      </div>
    </div>
  );
}

/* ── Sub-components ── */
function Section({ title, children }) {
  return (
    <div className={styles.section}>
      <div className={styles.sectionTitle}>{title}</div>
      {children}
    </div>
  );
}

function SettingRow({ label, desc, children }) {
  return (
    <div className={styles.row}>
      <div className={styles.rowInfo}>
        <div className={styles.rowLabel}>{label}</div>
        {desc && <div className={styles.rowDesc}>{desc}</div>}
      </div>
      <div className={styles.rowControl}>{children}</div>
    </div>
  );
}
