
import React, { useState, useMemo } from "react";
import { Icons } from "../components/Icons";
import { ProductModal }      from "../components/ProductModal";
import { ConfirmDeleteModal } from "../components/ConfirmDeleteModal";
import { AdjustStockModal }  from "../components/AdjustStockModal";
import { fmt } from "../utils/helpers";
import styles from "./ProductsPage.module.css";

export function ProductsPage({ products, orgId, globalThreshold, onRefresh }) {
  const [search,    setSearch]    = useState("");
  const [showAdd,   setShowAdd]   = useState(false);
  const [editing,   setEditing]   = useState(null);
  const [deleting,  setDeleting]  = useState(null);
  const [adjusting, setAdjusting] = useState(null);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return products.filter(
      (p) => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)
    );
  }, [products, search]);

  const getThreshold = (p) => p.threshold ?? globalThreshold;
  const isLow  = (p) => p.qty <= getThreshold(p);
  const isOut  = (p) => p.qty === 0;

  return (
    <div>
      {/* Header */}
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Products</h1>
          <p className={styles.pageSub}>
            {products.length} product{products.length !== 1 ? "s" : ""} in your inventory
          </p>
        </div>
        <button className="btn btn-primary btn-sm" onClick={() => setShowAdd(true)}>
          <Icons.Plus /> Add product
        </button>
      </div>

      <div className={styles.body}>
        {/* Search + count row */}
        <div className={styles.actionsRow}>
          <div className={styles.searchWrap}>
            <Icons.Search />
            <input
              className={styles.searchInput}
              placeholder="Search by name or SKU…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <span className={styles.countLabel}>
            {filtered.length !== products.length
              ? `${filtered.length} of ${products.length}`
              : products.length}{" "}
            result{products.length !== 1 ? "s" : ""}
          </span>
        </div>

        {/* Table */}
        <div className="card">
          {filtered.length === 0 ? (
            <div className="empty">
              <div className="emptyIcon">📦</div>
              <div className="emptyTitle">
                {products.length === 0 ? "No products yet" : "No results found"}
              </div>
              <p>
                {products.length === 0
                  ? "Add your first product to get started."
                  : "Try a different name or SKU."}
              </p>
              {products.length === 0 && (
                <button className="btn btn-primary btn-sm" style={{ marginTop: 16 }} onClick={() => setShowAdd(true)}>
                  <Icons.Plus /> Add product
                </button>
              )}
            </div>
          ) : (
            <div className="tableWrap">
              <table>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>SKU</th>
                    <th>Qty on hand</th>
                    <th>Selling price</th>
                    <th>Cost price</th>
                    <th>Threshold</th>
                    <th>Status</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((p) => {
                    const thr = getThreshold(p);
                    const low = isLow(p);
                    const out = isOut(p);
                    return (
                      <tr key={p.id}>
                        <td>
                          <div style={{ fontWeight: 500 }}>{p.name}</div>
                          {p.description && (
                            <div className="muted" style={{ fontSize: 12 }}>{p.description}</div>
                          )}
                        </td>
                        <td><span className="mono">{p.sku}</span></td>
                        <td>
                          <span className="qtyPill" style={{
                            color: out ? "var(--red)" : low ? "var(--yellow)" : "var(--green)",
                          }}>
                            {p.qty}
                          </span>
                        </td>
                        <td className="muted">{p.sellingPrice != null ? `$${fmt(p.sellingPrice)}` : "—"}</td>
                        <td className="muted">{p.costPrice    != null ? `$${fmt(p.costPrice)}`    : "—"}</td>
                        <td className="muted">{thr}</td>
                        <td>
                          {out
                            ? <span className="badge badge-red">Out of stock</span>
                            : low
                            ? <span className="badge badge-yellow">Low stock</span>
                            : <span className="badge badge-green">In stock</span>}
                        </td>
                        <td>
                          <div className={styles.rowActions}>
                            <button className="iconBtn" title="Adjust stock" onClick={() => setAdjusting(p)}>
                              <Icons.AdjustStock />
                            </button>
                            <button className="iconBtn" title="Edit" onClick={() => setEditing(p)}>
                              <Icons.Edit />
                            </button>
                            <button className="iconBtn iconBtnDanger" title="Delete" onClick={() => setDeleting(p)}>
                              <Icons.Trash />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      {showAdd   && <ProductModal      orgId={orgId} onSave={onRefresh} onClose={() => setShowAdd(false)} />}
      {editing   && <ProductModal      product={editing}  orgId={orgId} onSave={onRefresh} onClose={() => setEditing(null)} />}
      {deleting  && <ConfirmDeleteModal product={deleting} orgId={orgId} onDelete={onRefresh} onClose={() => setDeleting(null)} />}
      {adjusting && <AdjustStockModal  product={adjusting} orgId={orgId} onSave={onRefresh} onClose={() => setAdjusting(null)} />}
    </div>
  );
}
