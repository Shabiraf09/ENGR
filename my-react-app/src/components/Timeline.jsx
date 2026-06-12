import { motion } from "framer-motion";

const Timeline = ({ items }) => {
  return (
    <div className="max-w-4xl mx-auto">

      {items.map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex gap-6 mb-12"
        >

          <div className="w-32 shrink-0">
            <span className="font-bold text-primary">
              {item.year}
            </span>
          </div>

          <div className="flex-1 bg-white shadow-lg rounded-xl p-6 border-l-4 border-primary">

            <h3 className="text-xl font-bold mb-2">
              {item.title}
            </h3>

            <p className="text-gray-600">
              {item.description}
            </p>

          </div>

        </motion.div>
      ))}
    </div>
  );
};

export default Timeline;