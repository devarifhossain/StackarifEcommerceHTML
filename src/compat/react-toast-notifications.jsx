import React, { createContext, useCallback, useContext, useRef, useState } from "react";

// Drop-in replacement for `react-toast-notifications` (unmaintained,
// React <=17 peer). Implements ToastProvider + useToasts({ addToast }).
const ToastContext = createContext(null);

const COLORS = {
  success: "#2ecc71",
  error: "#e74c3c",
  warning: "#f39c12",
  info: "#3498db"
};

export const ToastProvider = ({ children, placement = "bottom-left" }) => {
  const [toasts, setToasts] = useState([]);
  const idRef = useRef(0);

  const removeToast = useCallback(id => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const addToast = useCallback(
    (content, options = {}) => {
      const id = ++idRef.current;
      setToasts(prev => [...prev, { id, content, options }]);
      const dismiss =
        options.autoDismiss === undefined ? true : options.autoDismiss;
      if (dismiss) {
        setTimeout(() => removeToast(id), options.autoDismissTimeout || 5000);
      }
      return id;
    },
    [removeToast]
  );

  const position =
    placement === "bottom-right"
      ? { right: 24, bottom: 24 }
      : placement === "top-left"
      ? { left: 24, top: 24 }
      : placement === "top-right"
      ? { right: 24, top: 24 }
      : { left: 24, bottom: 24 };

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
      <div style={{ position: "fixed", zIndex: 9999, ...position }}>
        {toasts.map(({ id, content, options }) => (
          <div
            key={id}
            style={{
              background: COLORS[options.appearance] || "#333",
              color: "#fff",
              padding: "12px 16px",
              borderRadius: 4,
              marginTop: 10,
              display: "flex",
              alignItems: "center",
              gap: 12,
              boxShadow: "0 4px 16px rgba(0,0,0,.25)"
            }}
          >
            <span>{content}</span>
            <button
              type="button"
              onClick={() => removeToast(id)}
              style={{
                background: "transparent",
                border: 0,
                color: "#fff",
                cursor: "pointer",
                fontSize: 16,
                lineHeight: 1
              }}
              aria-label="Close"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToasts = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    return {
      toasts: [],
      addToast: () => {},
      removeToast: () => {}
    };
  }
  return ctx;
};

export default ToastProvider;
