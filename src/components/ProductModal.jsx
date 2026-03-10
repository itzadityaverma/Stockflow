import React, { useState } from "react";
import { Modal } from "./Modal";
import { DB } from "../utils/db";
import { uid, now } from "../utils/helpers";
import { toast } from "../hooks/useToast.jsx";
import styles from "./ProductModal.module.css";

const EMPTY = {
  name: "", sku: "", description: "",
  qty: "", costPrice: "", sellingPrice: "", threshold: "",
};

export function ProductModal({ product, orgId, onSave, onClose }) {
  const editing = !!product;

  const [form, setForm] = useState(
    editing
      ? {
          name: product.name,
          sku: product.sku,
          description: product.description || "",
          qty: String(product.qty),
          costPrice: product.costPrice ?? "",
          sellingPrice: product.sellingPrice ?? "",
          threshold: product.threshold ?? "",
        }
      : EMPTY
  );
  const [errs, setErrs] = useState({});

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrs((er) => ({ ...er, [key]: null }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Product name is required.";
    if (!form.sku.trim())  e.sku  = "SKU is required.";
    if (form.qty === "" || isNaN(Number(form.qty)) || Number(form.qty) < 0)
      e.qty = "Enter a valid quantity (0 or more).";
    return e;
  };

  const handleSave = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrs(e); return; }

    const products = DB.get("sf_products_" + orgId, []);

    // SKU uniqueness per org
    const dup = products.find(
      (p) => p.sku.toLowerCase() === form.sku.trim().toLowerCase() && p.id !== product?.id
    );
    if (dup) { setErrs({ sku: "This SKU is already used by another product." }); return; }

    const data = {
      id:           product?.id || uid(),
      orgId,
      name:         form.name.trim(),
      sku:          form.sku.trim().toUpperCase(),
      description:  form.description.trim(),
      qty:          parseInt(form.qty, 10),
      costPrice:    form.costPrice    !== "" ? parseFloat(form.costPrice)    : null,
      sellingPrice: form.sellingPrice !== "" ? parseFloat(form.sellingPrice) : null,
      threshold:    form.threshold    !== "" ? parseInt(form.threshold, 10)  : null,
      createdAt:    product?.createdAt || now(),
      updatedAt:    now(),
    };

    if (editing) {
      DB.set("sf_products_" + orgId, products.map((p) => (p.id === data.id ? data : p)));
      toast.success("Product updated.");
    } else {
      DB.set("sf_products_" + orgId, [...products, data]);
      toast.success("Product added to inventory.");
    }

    onSave();
    onClose();
  };

  return (
    <Modal
      title={editing ? "Edit product" : "Add new product"}
      onClose={onClose}
      footer={
        <>
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSave}>
            {editing ? "Save changes" : "Add product"}
          </button>
        </>
      }
    >
      <div className={styles.formGrid}>
        <div className="field">
          <label>Product name *</label>
          <input value={form.name} onChange={set("name")} placeholder="e.g. Wireless Mouse" />
          {errs.name && <div className="err">{errs.name}</div>}
        </div>
        <div className="field">
          <label>SKU *</label>
          <input value={form.sku} onChange={set("sku")} placeholder="e.g. WM-001" style={{ textTransform: "uppercase" }} />
          {errs.sku && <div className="err">{errs.sku}</div>}
        </div>
      </div>

      <div className="field">
        <label>Description</label>
        <input value={form.description} onChange={set("description")} placeholder="Optional short description" />
      </div>

      <div className={styles.formGrid}>
        <div className="field">
          <label>Qty on hand *</label>
          <input value={form.qty} onChange={set("qty")} placeholder="0" type="number" min="0" />
          {errs.qty && <div className="err">{errs.qty}</div>}
        </div>
        <div className="field">
          <label>Low stock threshold</label>
          <input value={form.threshold} onChange={set("threshold")} placeholder="Uses global default" type="number" min="0" />
        </div>
      </div>

      <div className={styles.formGrid}>
        <div className="field">
          <label>Cost price</label>
          <input value={form.costPrice} onChange={set("costPrice")} placeholder="0.00" type="number" min="0" step="0.01" />
        </div>
        <div className="field">
          <label>Selling price</label>
          <input value={form.sellingPrice} onChange={set("sellingPrice")} placeholder="0.00" type="number" min="0" step="0.01" />
        </div>
      </div>
    </Modal>
  );
}
