import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

export default function Project() {
  const projectList = [
    {
      title: "EcoReadLoop",
      category: "Book Sharing Platform",
      desc: "A platform where students and readers can rent, donate, sell, or buy second-hand books directly without any seller commission.",
      tech: ["React.js", "Express.js", "MongoDB", "Node.js", "TailwindCSS"],
      img: "/ecoreadloop.png",
      live: "https://eco-read-loop-frontend.vercel.app/",
      githubFrontend: "https://github.com/VshnviJ07/EcoReadLoop-frontend",
      githubBackend: "https://github.com/VshnviJ07/EcoReadloop-backend",
    },
    {
      title: "InkFusion",
      category: "Notes App",
      desc: "A notepad web app with authentication that lets users create, edit, and manage notes securely, built using the MERN stack.",
      tech: ["React.js", "Express.js", "Node.js", "MongoDB", "Tailwind"],
      img: "/Inkfusion.png",
      live: "https://inkfusion-frontend-rqiy.vercel.app/",
      githubFrontend: "https://github.com/VshnviJ07/inkfusion-frontend",
      githubBackend: "https://github.com/VshnviJ07/inkfusion-backend",
    },
    {
      title: "FactStream",
      category: "Real-time News App",
      desc: "A React.js web app that provides real-time, accurate facts and information in an engaging and easy-to-read format.",
      tech: ["React.js", "Bootstrap", "MongoDB", "News API"],
      img: "/factstream.png",
      live: "#",
      githubFrontend: "https://github.com/VshnviJ07/FactStream",
    },
    {
      title: "TextUtils",
      category: "Text Analyzer Tool",
      desc: "A web app that allows users to analyze, edit, and manipulate text efficiently with multiple features.",
      tech: ["React.js", "Bootstrap"],
      img: "/textutils.png",
      live: "https://textutils1-omega.vercel.app/",
      githubFrontend: "https://github.com/VshnviJ07/Textutils1",
    },
    {
      title: "Restaurant Web",
      category: "Restaurant Website",
      desc: "A modern responsive restaurant website showcasing menu, food categories, testimonials, and contact form with a clean interface.",
      tech: ["HTML", "CSS", "JavaScript"],
      img: "/restaurant.png",
      live: "https://restaurant-web-nu-woad.vercel.app/",
      githubFrontend: "https://github.com/VshnviJ07/Restaurant_web",
    },
    {
      title: "Weather Forecast App",
      category: "Weather App",
      desc: "Real-time weather forecast app fetching live data from an API with a fully responsive UI.",
      tech: ["HTML", "CSS", "OpenWeather API", "JavaScript"],
      img: "/weatherforcast.png",
      live: "#",
      githubFrontend: "https://github.com/VshnviJ07/weather_forcast",
    },
  ];

  return (
    <section
      id="projects"
      className="min-h-screen bg-gradient-to-b from-black via-purple-950 to-black text-white px-6 py-16"
    >
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-4 text-purple-400 drop-shadow-[0_0_15px_rgba(168,85,247,0.8)]"
        >
          Our Projects
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gray-300 mb-12 max-w-2xl mx-auto"
        >
          Developed projects in the field of growing technologies containing
          MERN, APIs and Web Development.
        </motion.p>

        {/* Project Grid */}
        <div className="grid md:grid-cols-3 sm:grid-cols-1 gap-10">
          {projectList.map((proj, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-[#0f0a1e]/80 backdrop-blur-md border border-purple-500/30 rounded-2xl overflow-hidden flex flex-col justify-between shadow-lg hover:shadow-purple-500/20 transition-all duration-300"
            >
              {/* Image Section */}
              <div className="relative w-full h-56 overflow-hidden group">
                <img
                  src={proj.img}
                  alt={proj.title}
                  className="w-full h-full object-contain bg-black transition-transform duration-500 group-hover:scale-105"
                />

                {/* Hover Description only on image */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-black/70 flex items-center justify-center p-4">
                  <p className="text-gray-300 text-sm text-center">
                    {proj.desc}
                  </p>
                </div>
              </div>

              {/* Project Info Section */}
              <div className="p-6 text-left flex flex-col flex-grow justify-between bg-[#0d051a]/90">
                <div>
                  <h3 className="text-xl font-semibold text-purple-300 mb-1">
                    {proj.title}
                  </h3>
                  <p className="text-yellow-400 text-sm mb-3">
                    {proj.category}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {proj.tech.map((t, i) => (
                      <span
                        key={i}
                        className="bg-purple-900/70 text-xs px-3 py-1 rounded-full border border-purple-400/40"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex flex-col gap-2">
                  <a
                    href={proj.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-yellow-400 text-black 
                               px-4 py-2 rounded-lg font-semibold text-sm hover:bg-yellow-300 transition-all"
                  >
                    Visit Live <ExternalLink size={16} />
                  </a>

                  {/* GitHub Buttons */}
                  {proj.githubFrontend && proj.githubBackend ? (
                    <div className="flex gap-2">
                      <a
                        href={proj.githubFrontend}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 border border-purple-400 text-purple-300 
                                   px-4 py-2 rounded-lg font-semibold text-sm w-1/2 hover:bg-purple-800/60 transition-all"
                      >
                        Frontend <Github size={16} />
                      </a>
                      <a
                        href={proj.githubBackend}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 border border-purple-400 text-purple-300 
                                   px-4 py-2 rounded-lg font-semibold text-sm w-1/2 hover:bg-purple-800/60 transition-all"
                      >
                        Backend <Github size={16} />
                      </a>
                    </div>
                  ) : (
                    <div className="flex justify-center">
                      <a
                        href={proj.githubFrontend}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 border border-purple-400 text-purple-300 
                                   px-4 py-2 rounded-lg font-semibold text-sm hover:bg-purple-800/60 transition-all w-1/2"
                      >
                        Github <Github size={16} />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
