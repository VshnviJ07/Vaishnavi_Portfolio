import { motion } from "framer-motion";
import { Home, Phone, Mail, Linkedin } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-b from-black via-purple-900 to-purple-950 px-6 py-10 text-white"
    >
      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl font-bold mb-10 text-center"
      >
        Get In Touch
      </motion.h2>

      {/* Contact Info Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="flex flex-col items-center gap-12 w-full md:w-1/2"
      >
        {/* Address */}
        <div className="flex flex-col items-center text-center">
          <div className="bg-purple-800/30 p-5 rounded-full shadow-lg mb-4">
            <Home className="text-purple-400 w-10 h-10" />
          </div>
          <h3 className="text-xl font-semibold mb-2 tracking-wide">ADDRESS</h3>
          <p className="text-gray-300 text-lg">Kanpur, Uttar Pradesh, India</p>
        </div>

        {/* Contact Number */}
        <div className="flex flex-col items-center text-center">
          <div className="bg-purple-800/30 p-5 rounded-full shadow-lg mb-4">
            <Phone className="text-purple-400 w-10 h-10" />
          </div>
          <h3 className="text-xl font-semibold mb-2 tracking-wide">CONTACT NUMBER</h3>
          <a
            href="tel:+918127413863"
            className="text-gray-300 text-lg hover:text-purple-400 transition no-underline"
          >
            +91 8127413863
          </a>
        </div>

        {/* Email */}
        <div className="flex flex-col items-center text-center">
          <div className="bg-purple-800/30 p-5 rounded-full shadow-lg mb-4">
            <Mail className="text-purple-400 w-10 h-10" />
          </div>
          <h3 className="text-xl font-semibold mb-2 tracking-wide">EMAIL ADDRESS</h3>
          <a
            href="mailto:jaiswalvaishnavi484@gmail.com"
            className="text-gray-300 text-lg hover:text-purple-400 transition no-underline"
          >
            jaiswalvaishnavi484@gmail.com
          </a>
        </div>

        {/* LinkedIn */}
        <div className="flex flex-col items-center text-center">
          <div className="bg-purple-800/30 p-5 rounded-full shadow-lg mb-4">
            <Linkedin className="text-purple-400 w-10 h-10" />
          </div>
          <h3 className="text-xl font-semibold mb-2 tracking-wide">LINKEDIN</h3>
          <a
            href="https://www.linkedin.com/in/vaishnavijaiswal0710"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 text-lg hover:text-purple-400 transition no-underline"
          >
            linkedin.com/in/vaishnavijaiswal0710
          </a>
        </div>
      </motion.div>
    </section>
  );
}
