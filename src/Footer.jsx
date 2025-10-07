// Footer.js
import React from "react";

export default function Footer() {
  return (
    <footer className="bg-purple-950 text-gray-300 py-6 text-center">
      <p>
        Designed & Built with 💜 by{" "}
        <span className="text-teal-400 font-semibold">Vaishnavi Jaiswal</span>
      </p>
      <p className="mt-2">© {new Date().getFullYear()} All rights reserved.</p>
    </footer>
  );
}
