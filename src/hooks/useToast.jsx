
import { useState, useEffect } from "react";
import { uid } from "../utils/helpers";

let _setter = null;

export const toast = {
  success: (msg) => _setter?.((t) => [...t, { id: uid(), type: "success", msg }]),
  error:   (msg) => _setter?.((t) => [...t, { id: uid(), type: "error",   msg }]),
  info:    (msg) => _setter?.((t) => [...t, { id: uid(), type: "info",    msg }]),
};

export function ToastContainer() {
  const [toasts, setToasts] = useState([]);
  _setter = setToasts;

  useEffect(() => {
    if (!toasts.length) return;
    const t = setTimeout(() => setToasts((prev) => prev.slice(1)), 3200);
    return () => clearTimeout(t);
  }, [toasts]);

  if (!toasts.length) return null;

  return (
    <div style={styles.wrap}>
      {toasts.map((t) => (
        <div key={t.id} style={{ ...styles.toast, ...styles[t.type] }}>
          {t.type === "success" && <CheckIcon />}
          {t.type === "error"   && <AlertIcon />}
          {t.msg}
        </div>
      ))}
    </div>
  );
}

/* ── Inline styles ── */
const styles = {
  wrap: {
    position: "fixed", bottom: 24, right: 24, zIndex: 200,
    display: "flex", flexDirection: "column", gap: 8,
  },
  toast: {
    display: "flex", alignItems: "center", gap: 10,
    padding: "12px 18px", borderRadius: 10, fontSize: 14, fontWeight: 500,
    boxShadow: "0 4px 24px rgba(0,0,0,0.4)",
    animation: "slideInRight 0.25s ease",
    minWidth: 220, maxWidth: 360,
    fontFamily: "var(--font-body)",
  },
  success: {
    background: "#142614",
    border: "1px solid rgba(34,197,94,0.3)",
    color: "var(--green)",
  },
  error: {
    background: "#1e0f0f",
    border: "1px solid rgba(239,68,68,0.3)",
    color: "var(--red)",
  },
  info: {
    background: "var(--surface)",
    border: "1px solid var(--border2)",
    color: "var(--text)",
  },
};

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
function AlertIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
      <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
    </svg>
  );
}
