import { motion } from "framer-motion";

function StatCard({
  title,
  value,
  icon,
  color = "#003B73",
  change = "",
}) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ duration: 0.25 }}
      className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6"
    >
      <div className="flex justify-between items-center">

        <div>
          <p className="text-sm text-slate-500">
            {title}
          </p>

          <h2
            className="text-3xl font-bold mt-2"
            style={{ color }}
          >
            {value}
          </h2>

          {change && (
            <p className="text-green-600 text-sm mt-2">
              {change}
            </p>
          )}
        </div>

        <div
          className="h-16 w-16 rounded-2xl flex items-center justify-center text-white text-3xl"
          style={{ background: color }}
        >
          {icon}
        </div>

      </div>
    </motion.div>
  );
}

export default StatCard;