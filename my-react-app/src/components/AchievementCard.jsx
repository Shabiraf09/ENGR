import { motion } from "framer-motion";

const AchievementCard = ({ title, description }) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="bg-white p-8 rounded-2xl shadow-lg"
    >
      <h3 className="text-xl font-bold text-primary mb-4">
        {title}
      </h3>

      <p className="text-gray-600">
        {description}
      </p>
    </motion.div>
  );
};

export default AchievementCard;