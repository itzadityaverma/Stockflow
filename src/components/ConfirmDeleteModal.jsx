
import React from "react";
import { Modal } from "./Modal";
import { DB } from "../utils/db";
import { toast } from "../hooks/useToast.jsx";
import { Icons } from "./Icons";

export function ConfirmDeleteModal({ product, orgId, onDelete, onClose }) {
  const handleDelete = () => {
    const products = DB.get("sf_products_" + orgId, []);
    DB.set("sf_products_" + orgId, products.filter((p) => p.id !== product.id));
    onDelete();
    toast.info(`"${product.name}" removed from inventory.`);
    onClose();
  };

  return (
    <Modal onClose={onClose} maxWidth={400} disableBackdropClose={false}>
      <div style={{ textAlign: "center", padding: "8px 0 0" }}>
        <div style={{
          width: 52, height: 52, background: "var(--red-dim)", borderRadius: "50%",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "var(--red)", margin: "0 auto 16px",
        }}>
          <Icons.Trash />
        </div>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, marginBottom: 8 }}>
          Delete product?
        </h2>
        <p style={{ color: "var(--text2)", fontSize: 14, lineHeight: 1.7 }}>
          <strong style={{ color: "var(--text)" }}>{product.name}</strong>{" "}
          ({product.sku}) will be permanently removed. This action cannot be undone.
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 24 }}>
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-danger" onClick={handleDelete}>Yes, delete</button>
        </div>
      </div>
    </Modal>
  );
}
