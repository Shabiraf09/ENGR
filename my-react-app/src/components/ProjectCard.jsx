import { motion } from "framer-motion";

const ProjectCard = ({ title, image, description }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="overflow-hidden rounded-2xl shadow-lg bg-white"
    >

      <img
        src={image}
        alt={title}
        className="w-full h-64 object-cover"
      />

      <div className="p-6">

        <h3 className="text-xl font-bold text-primary">
          {title}
        </h3>

        <p className="mt-3 text-gray-600">
          {description}
        </p>

      </div>

    </motion.div>
  );
};

export default ProjectCard;