import React, {
  createContext,
  useState,
  useContext,
  useCallback,
  useRef,
} from 'react';
import './Notification.css';
import { CheckCircle, Info, XCircle, X } from 'lucide-react';

const NotificationContext = createContext(null);

export const useNotification = () => useContext(NotificationContext);

let _idCounter = 0;

export const NotificationProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);
  const timers = useRef({});

  const dismiss = useCallback((id) => {
    // Trigger exit animation
    setToasts((prev) =>
      prev.map((t) => (t.id === id ? { ...t, exiting: true } : t))
    );
    // Remove after animation
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 380);
    if (timers.current[id]) {
      clearTimeout(timers.current[id]);
      delete timers.current[id];
    }
  }, []);

  const showNotification = useCallback(
    (message, type = 'success', duration = 4500) => {
      const id = ++_idCounter;
      const title =
        type === 'success'
          ? 'Success'
          : type === 'error'
          ? 'Error'
          : 'Notice';

      setToasts((prev) => {
        // Max 4 toasts visible at once; remove oldest if needed
        const trimmed = prev.length >= 4 ? prev.slice(1) : prev;
        return [...trimmed, { id, message, type, title, duration, exiting: false }];
      });

      timers.current[id] = setTimeout(() => dismiss(id), duration);
    },
    [dismiss]
  );

  const iconFor = (type) => {
    if (type === 'success') return <CheckCircle size={18} color="var(--color-gold)" />;
    if (type === 'error') return <XCircle size={18} color="#ff4c4c" />;
    return <Info size={18} color="#64a0ff" />;
  };

  return (
    <NotificationContext.Provider value={{ showNotification }}>
      {children}

      <div className="notification-stack" role="region" aria-label="Notifications" aria-live="polite">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`toast-notification ${toast.type}${toast.exiting ? ' exiting' : ''}`}
            role="alert"
          >
            <div className="toast-icon">{iconFor(toast.type)}</div>

            <div className="toast-content">
              <p className="toast-title">{toast.title}</p>
              <p>{toast.message}</p>
            </div>

            <button
              className="toast-close"
              onClick={() => dismiss(toast.id)}
              aria-label="Dismiss notification"
            >
              <X size={16} />
            </button>

            <div
              className="toast-progress"
              style={{ '--duration': `${toast.duration}ms` }}
            />
          </div>
        ))}
      </div>
    </NotificationContext.Provider>
  );
};
