import { motion } from "framer-motion";

export default function ToastStack({ toasts }) {
  return (
    <div className="toast-wrap">
      {toasts.map((t) => (
        <motion.div
          key={t.id}
          className="toast"
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 400, damping: 28 }}
        >
          {t.message}
        </motion.div>
      ))}
    </div>
  );
}
