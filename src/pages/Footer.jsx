import React from "react";
import { FaInstagram, FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6"; // for Twitter X logo

const SocialFooter = () => {
  return (
    <footer className="bg-black text-white max-w-5xl mx-auto"> 
      <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Social Icons */}
        <div className="flex space-x-6 text-2xl">
          <a
            href="#"
            className="hover:text-gray-400 transition"
            aria-label="Instagram"
          >
            <FaInstagram />
          </a>
          <a
            href="#"
            className="hover:text-gray-400 transition"
            aria-label="X (Twitter)"
          >
            <FaXTwitter />
          </a>
          <a
            href="#"
            className="hover:text-gray-400 transition"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn />
          </a>
          <a
            href="#"
            className="hover:text-gray-400 transition"
            aria-label="Facebook"
          >
            <FaFacebookF />
          </a>
        </div>

        {/* Copyright */}
        <div className="text-xs text-gray-400">
          © 2025 MAKEMYTRIP PVT. LTD.
        </div>
      </div>
    </footer>
  );
};

export default SocialFooter;
