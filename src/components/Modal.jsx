
import React from "react";
import { Icons } from "./Icons";
import styles from "./Modal.module.css";

export function Modal({ title, onClose, children, footer, maxWidth = 520, disableBackdropClose = false }) {
  const handleBackdrop = (e) => {
    if (!disableBackdropClose && e.target === e.currentTarget) onClose();
  };

  return (
    <div className={styles.overlay} onClick={handleBackdrop}>
      <div className={styles.modal} style={{ maxWidth }}>
        {title && (
          <div className={styles.header}>
            <h2 className={styles.title}>{title}</h2>
            <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
              <Icons.Close />
            </button>
          </div>
        )}
        <div className={styles.body}>{children}</div>
        {footer && <div className={styles.footer}>{footer}</div>}
      </div>
    </div>
  );
}
