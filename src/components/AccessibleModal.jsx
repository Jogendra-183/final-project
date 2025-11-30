import React, { useEffect, useRef } from "react";
import PropTypes from "prop-types";

export default function AccessibleModal({
  open,
  onClose,
  labelledBy,
  children,
  className = "",
}) {
  const rootRef = useRef(null);
  const prevActive = useRef(null);

  useEffect(() => {
    if (!open) return;

    prevActive.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusable = rootRef.current?.querySelector(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    (focusable || rootRef.current)?.focus?.();

    function onKey(e) {
      if (e.key === "Escape") onClose();

      if (e.key === "Tab") {
        const nodes = rootRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (nodes.length === 0) {
          e.preventDefault();
          return;
        }

        const first = nodes[0];
        const last = nodes[nodes.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      prevActive.current?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="preview-overlay" role="presentation" onMouseDown={onClose}>
      <div
        className={`modal-dialog ${className}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        ref={rootRef}
        tabIndex={-1}
        onMouseDown={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}

AccessibleModal.propTypes = {
  open: PropTypes.bool,
  onClose: PropTypes.func.isRequired,
  labelledBy: PropTypes.string,
  children: PropTypes.node,
  className: PropTypes.string,
};
