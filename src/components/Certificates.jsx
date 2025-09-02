import React from "react";
import { motion } from "framer-motion";
import Certificate from "../assets/certificate.jpg"; // imported image

const certificates = [
  {
    title: "Azure Fundamentals (AZ-900)",
    issuer: "Microsoft",
    year: "2023",
    link: "https://www.credly.com/badges/ee3a6a6f-5be5-4684-b594-86a67c2a5fe7/public_url",
  },
  {
    title: "Power Platform Fundamentals (PL-900)",
    issuer: "Microsoft",
    year: "2023",
    link: "https://www.credly.com/badges/3711ffc4-cc2b-4fc1-aa64-4be098237366/public_url",
  },
  {
        title: "AI Skills in Software Development Life Cycle",
        issuer: "CDAC",
        year: "2025",
        link: Certificate, // 👈 use imported image here
  },
  {
        title: "Cybersecurity Essentials",
        issuer: "Cisco",
        year: "2024",
        link: "https://www.credly.com/badges/4576e4c0-8d56-4214-9fe3-9ed4f2413000",
  },
  {
    title: "AWS Academy Cloud Foundations",
    issuer: "AWS",
    year: "2023",
    link: "https://www.credly.com/badges/28882b65-ca29-4243-b80e-3e422bac5b2b", // 👈 use imported image here
  },
//   {
//     title: "Cybersecurity Essentials",
//     issuer: "Cisco",
//     year: "2024",
//     link: "https://www.credly.com/badges/4576e4c0-8d56-4214-9fe3-9ed4f2413000",
//   },
];

const Certificates = () => {
  return (
    <section id="certificates" className="py-16 text-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.h2
          className="text-3xl font-bold mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          🎓 Certificates
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, index) => (
            <motion.div
              key={index}
              className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 hover:shadow-lg hover:shadow-cyan-500/30 transition duration-300"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.2 }}
            >
              <h3 className="text-xl font-semibold text-cyan-400">
                {cert.title}
              </h3>
              <p className="text-gray-400 mt-2">{cert.issuer}</p>
              <p className="text-sm text-gray-500">{cert.year}</p>
              {cert.link && (
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-cyan-500 hover:underline text-sm"
                >
                  View Certificate →
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
