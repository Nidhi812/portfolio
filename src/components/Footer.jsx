import React from 'react';
import { FaLinkedin, FaGithub, FaDownload } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';
import { BsFillPersonLinesFill } from "react-icons/bs";


const Footer = () => {
  return (
    <footer className="border-b border-neutral-900 bg-neutral-950 text-neutral-300 py-6">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <h2 className="text-lg font-bold text-center">Contact Information</h2>
          <p className="text-center">Ghaziabad, Uttar Pradesh, India</p>
          <p className="text-center">Phone: +91 8126922092</p>
        </div>
        <div className="flex space-x-6">
          <a href="mailto:nidhipanghal84@gmail.com" title="Email" className="hover:text-cyan-300" target="_blank" rel="noopener noreferrer">
            <HiOutlineMail size={24} />
          </a>
          <a href="https://www.linkedin.com/in/nidhi-panghal-a86539210/" title="LinkedIn" className="hover:text-cyan-300" target="_blank" rel="noopener noreferrer">
            <FaLinkedin size={24} />
          </a>
          <a href="https://github.com/Nidhi812" title="GitHub" className="hover:text-cyan-300" target="_blank" rel="noopener noreferrer">
            <FaGithub size={24} />
          </a>
          {/* <a href="/Nidhi Panghal.pdf" title="Download Resume" download="Nidhi_Panghal.pdf" className="hover:text-cyan-300">
            <BsFillPersonLinesFill size={24} />
          </a> */}
          <a
  href="/Nidhi_Panghal.pdf"
  download="Nidhi_Panghal.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-center gap-2 hover:text-cyan-300"
>
  <BsFillPersonLinesFill size={24} />
  </a>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-4 text-center">
        <p>&copy; {new Date().getFullYear()} Nidhi Panghal. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
