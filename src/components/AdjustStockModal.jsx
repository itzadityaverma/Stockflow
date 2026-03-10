
import React, { useState } from "react";
import { Modal } from "./Modal";
import { DB } from "../utils/db";
import { now } from "../utils/helpers";
import { toast } from "../hooks/useToast.jsx";

export function AdjustStockModal({ product, orgId, onSave, onClose }) {
  const [delta, setDelta] = useState("");
  const [note, setNote]   = useState("");
  const [err, setErr]     = useState("");

  const preview = delta !== "" && !isNaN(Number(delta))
    ? Math.max(0, product.qty + parseInt(delta, 10))
    : null;

  const handleApply = () => {
    if (delta === "" || isNaN(Number(delta))) {
      setErr("Enter a number. Use a negative value to reduce stock.");
      return;
    }
    const newQty = Math.max(0, product.qty + parseInt(delta, 10));
    const products = DB.get("sf_products_" + orgId, []);
    DB.set(
      "sf_products_" + orgId,
      products.map((p) =>
        p.id === product.id
          ? { ...p, qty: newQty, updatedAt: now(), lastAdjNote: note || null }
          : p
      )
    );
    onSave();
    toast.success(`Stock updated: ${product.name} → ${newQty} units`);
    onClose();
  };

  return (
    <Modal
      title="Adjust stock"
      onClose={onClose}
      maxWidth={420}
      footer={
        <>
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleApply}>Apply adjustment</button>
        </>
      }
    >
      {/* Current stock summary */}
      <div style={{
        marginBottom: 20, padding: "14px 16px",
        background: "var(--surface2)", borderRadius: "var(--radius)",
        border: "1px solid var(--border)",
      }}>
        <div style={{ fontSize: 12, color: "var(--text2)", marginBottom: 4 }}>Current stock</div>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 24, lineHeight: 1 }}>
          {product.qty}{" "}
          <span style={{ fontSize: 14, fontWeight: 400, color: "var(--text2)" }}>units</span>
        </div>
        <div style={{ fontSize: 12, color: "var(--text2)", marginTop: 4 }}>
          {product.name} · <span style={{ fontFamily: "monospace" }}>{product.sku}</span>
        </div>
      </div>

      <div className="field">
        <label>Adjustment (+/- units)</label>
        <input
          value={delta}
          onChange={(e) => { setDelta(e.target.value); setErr(""); }}
          placeholder="e.g. +10 or -3"
          type="number"
          autoFocus
        />
        {err && <div className="err">{err}</div>}
        {preview !== null && (
          <div style={{ marginTop: 6, fontSize: 12, color: "var(--text2)" }}>
            New quantity:{" "}
            <strong style={{ color: "var(--text)" }}>{preview} units</strong>
          </div>
        )}
      </div>

      <div className="field" style={{ marginBottom: 0 }}>
        <label>Note (optional)</label>
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="e.g. Received shipment, Stock count"
          onKeyDown={(e) => e.key === "Enter" && handleApply()}
        />
      </div>
    </Modal>
  );
}
