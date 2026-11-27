import { useEffect } from "react";

const styles = {
  success: "bg-green-50 text-green-800 border-green-200",
  error: "bg-red-50 text-red-700 border-red-200",
};

export default function Toast({ message, type = "success", onClose, duration = 8000 }) {
  // Auto-dismiss after `duration` ms. Cleanup stops the timer if the
  // toast is replaced or the component unmounts.
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  return (
    <div
      role={type === "error" ? "alert" : "status"}
      className={`fixed top-5 right-5 z-50 flex max-w-sm items-start gap-3 rounded-lg border p-4 text-sm shadow-lg ${styles[type]}`}
    >
      <p className="flex-1">{message}</p>

      <button
        type="button"
        onClick={onClose}
        aria-label="Dismiss notification"
        className="text-lg leading-none opacity-60 hover:opacity-100"
      >
        ×
      </button>
    </div>
  );
}