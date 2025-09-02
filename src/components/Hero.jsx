import { HERO_CONTENT } from "./../constants/index";
import profilePic from "../assets/my.jpg";
import { motion } from "framer-motion";

const container = (delay) => ({
  hidden: { y: -100, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      delay: delay,
      duration: 0.5,
    },
  },
});

const Hero = () => {
  return (
    <div className="border-b border-neutral-900 pb-12 lg:mb-35">
      <div className="flex flex-wrap items-center">
        
        {/* LEFT SIDE - Name + About */}
        <div className="w-full lg:w-1/2">
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            
            {/* Name */}
            <motion.h1
              variants={container(0)}
              initial="hidden"
              animate="visible"
              className="pb-6 text-5xl font-bold tracking-tight lg:mt-8 lg:text-6xl"
            >
              Nidhi Panghal
            </motion.h1>
            
            {/* Role */}
            <motion.span
              variants={container(0.5)}
              initial="hidden"
              animate="visible"
              className="bg-gradient-to-r from-pink-300 via-slate-500 to-purple-500 
              bg-clip-text text-3xl md:text-4xl font-semibold tracking-tight text-transparent"
            >
              Full Stack Developer
            </motion.span>
            
            {/* Hero Content */}
            <motion.p
              variants={container(1)}
              initial="hidden"
              animate="visible"
              className="my-6 max-w-2xl text-lg md:text-xl leading-relaxed font-normal text-gray-300"
            >
              {HERO_CONTENT}
            </motion.p>
          </div>
        </div>

        {/* RIGHT SIDE - Profile Picture */}
        <div className="w-full lg:w-1/2 lg:pb-12 flex justify-center">
          <motion.img
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 1, duration: 1.2 }}
            className="w-64 h-64 md:w-96 md:h-96 object-cover rounded-full shadow-2xl border-4 border-neutral-800"
            src={profilePic}
            alt="Nidhi Panghal"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;


// import { HERO_CONTENT } from "./../constants/index";
// import profilePic from "../assets/my.jpg";
// import { motion } from "framer-motion";

// const container = (delay) => ({
//   hidden: { y: -100, opacity: 0 },
//   visible: {
//     y: 0,
//     opacity: 1,
//     transition: {
//       delay: delay,
//       duration: 0.5,
//     },
//   },
// });

// const Hero = () => {
//   return (
//     <div className="border-b border-neutral-900 pb-4 lg:mb-35">
//       <div className="flex flex-wrap">
//         <div className="w-full lg:w-1/2">
//           <div className="flex flex-col items-center lg:items-start">
//             <motion.h1
//               variants={container(0)}
//               initial="hidden"
//               animate="visible"
//               className="pb-16 text-4xl font-thin tracking-tight lg:mt-8 lg:text-6xl"
//             >
//               Nidhi Panghal
//             </motion.h1>
//             <motion.span
//               variants={container(0.5)}
//               initial="hidden"
//               animate="visible"
//               className="bg-gradient-to-r from-pink-300 via-slate-500 
//             to-purple-500 bg-clip-text text-4xl tracking-tight text-transparent"
//             >
//               Full Stack Developer
//             </motion.span>
//             <motion.p
//               variants={container(1)}
//               initial="hidden"
//               animate="visible"
//               className="my-2 max-w-xl py-6 font-light tracking-tighter"
//             >
//               {HERO_CONTENT}
//             </motion.p>
//           </div>
//         </div>
//         <div className="w-full lg:w-1/2 lg:pb-12 ">
//           <div className="flex justify-center">
//           <motion.img
//               initial={{ x: 100, opacity: 0 }}
//               animate={{ x: 0, opacity: 1 }}
//               transition={{ delay: 1, duration: 1.2 }}
//               className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-full shadow-2xl border-4 border-neutral-800 w-72 h-72 md:w-96 md:h-96 object-cover rounded-xl shadow-lg border-2 border-neutral-700"
//               src={profilePic}
//               alt="Nidhi Panghal"
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Hero;
