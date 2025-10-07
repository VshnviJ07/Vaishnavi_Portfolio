import React, { useState, useEffect } from "react";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { motion } from "framer-motion";

export default function Home() {
  const texts = [
    "A self-taught Web Developer 💻",
    "Passionate about creating meaningful Products 🚀",
    "Loves React, Tailwind & UI/UX 🎨",
  ];

  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [backspace, setBackspace] = useState(false);

  // Typing effect
  useEffect(() => {
    if (index === texts.length) {
      setIndex(0);
      return;
    }

    if (subIndex === texts[index].length + 1 && !backspace) {
      setTimeout(() => setBackspace(true), 1000);
      return;
    }

    if (subIndex === 0 && backspace) {
      setBackspace(false);
      setIndex((prev) => prev + 1);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (backspace ? -1 : 1));
      setText(texts[index].substring(0, subIndex));
    }, backspace ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [subIndex, index, backspace]);

  return (
    <section
      id="home"
      className="min-h-screen bg-gradient-to-b from-black via-purple-950 to-black 
                 text-white flex flex-col md:flex-row items-center justify-center 
                 px-6 md:px-16 py-12 gap-8 md:gap-12"
    >
      {/* LEFT SIDE CONTENT */}
      <div className="flex-1 text-center md:text-right pr-0 md:pr-12">
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold text-white mb-4"
        >
          Hello! I’m{" "}
          <span className="text-teal-400 whitespace-nowrap">
            Vaishnavi Jaiswal
          </span>
        </motion.h1>

        {/* Typing Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-4 text-lg max-w-xl text-purple-200 h-10 ml-auto"
        >
          {text}
          <span className="border-r-2 border-purple-400 animate-pulse ml-1"></span>
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-6 flex gap-4 flex-wrap justify-center md:justify-end"
        >
          <a
            href="/contact"
            className="flex items-center gap-2 bg-teal-500 hover:bg-teal-600 
                       text-white px-6 py-2 rounded-lg shadow-md transition"
          >
            <MdEmail size={20} /> Get In Touch
          </a>

          <a
            href="/resume.pdf"
            download
            className="bg-black hover:bg-gray-800 text-white px-6 py-2 
                       rounded-lg shadow-md transition"
          >
            Download Resume
          </a>
        </motion.div>

        {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="mt-8 flex gap-6 text-2xl text-purple-300 justify-center md:justify-end"
        >
          <a
            href="https://www.linkedin.com/in/vaishnavijaiswal0710"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://github.com/VshnviJ07"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition"
          >
            <FaGithub />
          </a>
          <a
            href="mailto:jaiswalvaishnavi484@gmail.com"
            className="hover:text-white transition"
          >
            <MdEmail />
          </a>
        </motion.div>
      </div>

      {/* RIGHT SIDE PROFILE + OCTAGON RING */}
      <div className="flex-1 flex justify-center md:justify-center">
        <div className="relative w-[280px] h-[280px] flex items-center justify-center">
          <svg viewBox="0 0 200 200" className="absolute w-full h-full">
            <defs>
              <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#9333ea" />
                <stop offset="100%" stopColor="#14b8a6" />
              </linearGradient>

              <clipPath id="octagonClip">
                <polygon points="60,20 140,20 180,60 180,140 140,180 60,180 20,140 20,60">
                  <animate
                    attributeName="points"
                    dur="1s"
                    repeatCount="indefinite"
                    keyTimes="0;0.5;1"
                    calcMode="spline"
                    keySplines="0.4 0 0.2 1; 0.4 0 0.2 1"
                    values="
                      60,20 140,20 180,60 180,140 140,180 60,180 20,140 20,60;
                      55,25 145,25 185,65 185,135 145,175 55,175 15,135 15,65;
                      60,20 140,20 180,60 180,140 140,180 60,180 20,140 20,60
                    "
                  />
                </polygon>
              </clipPath>
            </defs>

            {/* Animated Octagon Ring */}
            <polygon
              fill="none"
              stroke="url(#grad1)"
              strokeWidth="10"
              points="60,20 140,20 180,60 180,140 140,180 60,180 20,140 20,60"
            >
              <animate
                attributeName="points"
                dur="1s"
                repeatCount="indefinite"
                keyTimes="0;0.5;1"
                calcMode="spline"
                keySplines="0.4 0 0.2 1; 0.4 0 0.2 1"
                values="
                  60,20 140,20 180,60 180,140 140,180 60,180 20,140 20,60;
                  55,25 145,25 185,65 185,135 145,175 55,175 15,135 15,65;
                  60,20 140,20 180,60 180,140 140,180 60,180 20,140 20,60
                "
              />
            </polygon>

            {/* Profile Image clipped to animated octagon */}
            <image
              href="/vaishnaviimage.png"
              width="200"
              height="200"
              clipPath="url(#octagonClip)"
              preserveAspectRatio="xMidYMid slice"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
