
import React from "react";
import { Icons } from "../components/Icons";
import { fmt } from "../utils/helpers";
import styles from "./DashboardPage.module.css";

export function DashboardPage({ products, globalThreshold, onNavigate }) {
  const total      = products.length;
  const totalUnits = products.reduce((s, p) => s + p.qty, 0);
  const getThreshold = (p) => p.threshold ?? globalThreshold;
  const lowStock   = products.filter((p) => p.qty <= getThreshold(p));

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Dashboard</h1>
          <p className={styles.pageSub}>Here's what's happening in your inventory today.</p>
        </div>
        <button className="btn btn-primary btn-sm" onClick={() => onNavigate("products")}>
          <Icons.Plus /> Add product
        </button>
      </div>

      <div className={styles.body}>
        {/* Stat cards */}
        <div className={styles.statsRow}>
          <StatCard color="orange" icon={<Icons.Box />} value={total} label="Total products" />
          <StatCard color="green"  icon={<Icons.Trending />} value={totalUnits} label="Total units in stock" />
          <StatCard color="red"    icon={<Icons.Warning />} value={lowStock.length} label="Low stock alerts" />
        </div>

        {/* Low stock table */}
        <div className="card">
          <div className="cardHeader">
            <div>
              <div className="cardTitle">Low stock items</div>
              <div className="cardSub">Products at or below their threshold</div>
            </div>
            {lowStock.length > 0 && (
              <span className="badge badge-red">
                <Icons.Alert /> {lowStock.length} alert{lowStock.length !== 1 ? "s" : ""}
              </span>
            )}
          </div>

          {lowStock.length === 0 ? (
            <div className="empty">
              <div className="emptyIcon">✅</div>
              <div className="emptyTitle">All stocked up!</div>
              <p>No products are below their low stock threshold right now.</p>
            </div>
          ) : (
            <div className="tableWrap">
              <table>
                <thead>
                  <tr>
                    <th>Product</th><th>SKU</th><th>Qty on hand</th>
                    <th>Threshold</th><th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {lowStock.map((p) => {
                    const thr = getThreshold(p);
                    const out = p.qty === 0;
                    return (
                      <tr key={p.id}>
                        <td>{p.name}</td>
                        <td><span className="mono">{p.sku}</span></td>
                        <td><span className="qtyPill" style={{ color: out ? "var(--red)" : "var(--yellow)" }}>{p.qty}</span></td>
                        <td className="muted">{thr}</td>
                        <td>
                          {out
                            ? <span className="badge badge-red">Out of stock</span>
                            : <span className="badge badge-yellow">Low stock</span>}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Recent products */}
        {products.length > 0 && (
          <div className="card" style={{ marginTop: 20 }}>
            <div className="cardHeader">
              <div className="cardTitle">Recent products</div>
              <button className="btn btn-ghost btn-sm" onClick={() => onNavigate("products")}>View all</button>
            </div>
            <div className="tableWrap">
              <table>
                <thead>
                  <tr><th>Name</th><th>SKU</th><th>Qty</th><th>Selling price</th></tr>
                </thead>
                <tbody>
                  {[...products]
                    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
                    .slice(0, 5)
                    .map((p) => (
                      <tr key={p.id}>
                        <td>{p.name}</td>
                        <td><span className="mono">{p.sku}</span></td>
                        <td>{p.qty}</td>
                        <td className="muted">{p.sellingPrice != null ? `$${fmt(p.sellingPrice)}` : "—"}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ color, icon, value, label }) {
  return (
    <div className={`${styles.statCard} ${styles[color]}`}>
      <div className={`${styles.statIcon} ${styles[color]}`}>{icon}</div>
      <div className={styles.statValue}>{value}</div>
      <div className={styles.statLabel}>{label}</div>
    </div>
  );
}
