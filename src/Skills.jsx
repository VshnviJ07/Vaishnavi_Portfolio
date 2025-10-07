import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const skillsData = {
  Languages: [
    { name: "C++", icon: "⚡" },
    { name: "Java", icon: "☕" },
    { name: "Python", icon: "🐍" },
    { name: "HTML", icon: "📄" },
    { name: "CSS", icon: "🎨" },
  ],
  Frameworks: [
    { name: "React.js", icon: "⚛️" },
    { name: "Node.js", icon: "🌿" },
    { name: "Express.js", icon: "🚂" },
    { name: "Bootstrap", icon: "🅱️" },
  ],
  Tools: [
    { name: "Git", icon: "🔧" },
    { name: "Figma", icon: "🎨" },
    { name: "VS Code", icon: "💻" },
  ],
  Databases: [
    { name: "MySQL", icon: "🐬" },
    { name: "MongoDB", icon: "🍃" },
  ],
  Others: [
    { name: "Machine Learning", icon: "🤖" },
    { name: "UI/UX", icon: "✨" },
  ],
};

const categories = Object.keys(skillsData);

const Skills = () => {
  const [activeTab, setActiveTab] = useState("Languages");

  return (
    <section 
     className="min-h-screen bg-gradient-to-b from-black via-purple-950 to-black text-white px-6 py-12">
      id="skills"
      <h2 className="text-4xl font-bold text-center mb-4 text-purple-400 drop-shadow-lg">
        SKILLS
      </h2>
      <p className="text-center text-gray-300 italic mb-10">
        I’ve mastered a multitude of skills — explore and pick what you need!
      </p>

      {/* Tabs */}
      <div className="flex justify-center space-x-4 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300
              ${activeTab === cat
                ? "bg-purple-600 text-white shadow-lg shadow-purple-500/40 scale-105"
                : "bg-purple-900 text-purple-300 hover:bg-purple-700 hover:text-white"
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Skills Card */}
      <div className="relative flex justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 50, rotateX: -90 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, y: -50, rotateX: 90 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-purple-900/70 via-black/80 to-purple-950/70 rounded-2xl shadow-xl shadow-purple-800/40 p-6 w-full max-w-3xl border border-purple-700/50"
          >
            <h3 className="text-2xl font-semibold mb-6 text-purple-300">
              {activeTab}
            </h3>
            <div className="flex flex-wrap gap-6 justify-center">
              {skillsData[activeTab].map((skill, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex flex-col items-center bg-purple-800/50 px-4 py-3 rounded-xl shadow-md border border-purple-600/50 hover:scale-110 hover:shadow-purple-500/50 transition"
                >
                  <span className="text-3xl text-purple-300">{skill.icon}</span>
                  <span className="mt-2 text-sm text-gray-200">{skill.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Skills;
