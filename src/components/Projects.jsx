import { PROJECTS } from "../constants";
import { motion } from "framer-motion";

const Projects = () => {
  return (
    <div className="border-b border-neutral-900 pb-4">
      <motion.h2
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -100 }}
        transition={{ duration: 0.5 }}
        className="my-20 text-center text-4xl"
      >
        Projects
      </motion.h2>
      <div>
        {PROJECTS.map((project, index) => (
          <div key={index} className="mb-8 flex flex-wrap lg:justify-center">
            <motion.div
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: -100 }}
              transition={{ duration: 1 }}
              className="w-full lg:w-1/4"
            >
              <img
                src={project.image}
                width={150}
                height={150}
                alt={project.title}
                className="mb-6 rounded"
              />
            </motion.div>

            <motion.div
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: 100 }}
              transition={{ duration: 1 }}
              className="w-full max-w-xl lg:w-3/4"
            >
              <h6 className="mb-4 font-semibold">{project.title}</h6>

              <div className="mb-4 text-neutral-400">
                {project.description.map((text, idx) => (
                  <span key={idx} className="block mb-2">
                    {text}
                  </span>
                ))}
              </div>

              {project.technologies.map((technology, idx) => (
                <span
                  key={idx}
                  className="mr-2 rounded bg-neutral-900 px-2 py-1 text-sm font-medium text-teal-500"
                >
                  {technology}
                </span>
              ))}

              <div className="flex flex-row gap-4 mt-4">
                {/* Show link only if it exists */}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-purple-400"
                  >
                    Visit Project Research
                  </a>
                )}

                {/* Show code link only if it exists */}
                {project.code && (
                  <a
                    href={project.code}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-purple-400"
                  >
                    {project.isResearch ? "Visit Research" : "Visit Code"}
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;


// import { PROJECTS } from "../constants";
// import {motion} from "framer-motion";

// const Projects = () => {
//   return (
//     <div className="border-b border-neutral-900 pb-4">
//       <motion.h2
//       whileInView={{ opacity: 1, y: 0 }}
//       initial={{ opacity: 0, y: -100 }}
//       transition={{ duration: 0.5 }}
//       className="my-20 text-center text-4xl">Projects</motion.h2>
//       <div>
//         {PROJECTS.map((project, index) => (
//           <div key={index} className="mb-8 flex flex-wrap lg:justify-center">
//             <motion.div 
//             whileInView={{ opacity: 1, x: 0 }}
//             initial={{ opacity: 0, x: -100 }}
//             transition={{ duration: 1 }}
//             className="w-full lg:w-1/4">
//               <img
//                 src={project.image}
//                 width={150}
//                 height={150}
//                 alt={project.title}
//                 className="mb-6 rounded"
//               />
//             </motion.div>
//             <motion.div
//             whileInView={{ opacity: 1, x: 0 }}
//             initial={{ opacity: 0, x: 100 }}
//             transition={{ duration: 1 }}
//             className="w-full max-w-xl lg:w-3/4">
//               <h6 className="mb-4 font-semibold">{project.title}</h6>
//               <div className="mb-4 text-neutral-400">
//                 {project.description.map((text, index) => (
//                   <span key={index} 
//                   className="block mb-2">
//                     {text}
//                   </span>
//                 ))}
//                 </div>
//               {project.technologies.map((technology, index) => (
//                 <span
//                   key={index}
//                   className="mr-2 rounded bg-neutral-900 
//               px-2 py-1 text-sm font-medium text-teal-500"
//                 >
//                   {technology}
//                 </span>
//               ))}
//                 <span className="flex flex-row gap-4 mt-4">
//                   <a
//                   href={project.link}
//                   target="_blank"
//                   rel="noreferrer"
//                   className="text-sm text-purple-400"
//                   >
//                     Visit Project
//                   </a>
//                   <a
//                   href={project.code}
//                   target="_blank"
//                   rel="noreferrer"
//                   className="text-sm text-purple-400"
//                   >
//                     Visit Research
//                   </a>
//                 </span>
//             </motion.div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Projects;
