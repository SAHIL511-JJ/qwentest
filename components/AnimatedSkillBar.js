// components/AnimatedSkillBar.js

"use client";

import { motion } from "framer-motion";

const AnimatedSkillBar = ({ skill, level, delay = 0 }) => {
  return (
    <div className="mb-6" >
      <div className="flex justify-between mb-2">
        <span className="text-gray-700 dark:text-gray-300 font-medium">{skill}</span>
        <span className="text-gray-700 dark:text-gray-300 font-medium">{level}%</span>
      </div>
      <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
          initial={{ width: 0 }}
          whileInView={{ width: level + "%" }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut", delay: delay }}
        />
      </div>
    </div>
  );
};

export default AnimatedSkillBar;
