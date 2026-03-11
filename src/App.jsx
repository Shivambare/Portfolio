import React from "react";
import { motion } from "framer-motion";
import { Download, Mail, ExternalLink, Github, Linkedin } from "lucide-react";

export default function FrontendPortfolio() {
  const navItems = ["About", "Skills", "Projects", "Education", "Contact"];

  // scroll animation
  const fadeUp = {
    hidden: { opacity: 0, y: 60, scale: 0.96 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  return (
    <div className="min-h-screen scroll-smooth bg-gradient-to-br from-purple-900 via-slate-900 to-indigo-900 text-white overflow-x-hidden">
      {/* Floating gradient blobs */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute w-72 h-72 bg-pink-500/30 rounded-full blur-3xl animate-pulse top-10 left-10" />
        <div className="absolute w-72 h-72 bg-cyan-500/30 rounded-full blur-3xl animate-pulse bottom-10 right-10" />
      </div>

      {/* Navbar */}
      <nav className="flex flex-wrap justify-between items-center px-6 md:px-10 py-5 backdrop-blur-md sticky top-0 z-50">
        <h1 className="text-xl md:text-2xl font-extrabold tracking-wide bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent">
          Shiv Ambare
        </h1>
        <div className="flex flex-wrap gap-4 md:gap-6 text-sm md:text-base">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="relative group transition-all duration-300 hover:text-cyan-400 hover:font-bold"
            >
              {item}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="max-w-3xl"
        >
          <motion.h2
            animate={{
              textShadow: [
                "0px 0px 10px rgba(34,211,238,0.3)",
                "0px 0px 25px rgba(236,72,153,0.6)",
                "0px 0px 10px rgba(34,211,238,0.3)",
              ],
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-4xl md:text-6xl font-extrabold mb-6"
          >
            Frontend Developer
          </motion.h2>

          <p className="text-slate-300 text-base md:text-lg mb-8 leading-relaxed">
            I build responsive, high-performance, and visually engaging web
            interfaces using modern frontend technologies.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#contact"
              className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-pink-500 hover:scale-105 transition-transform rounded-2xl font-semibold shadow-lg"
            >
              Hire Me
            </a>

            <a
              href="https://drive.google.com/file/d/1Kb1WY9AGVInmMCsJgmibM_7wQPpydq_q/view?usp=drive_link"
              download
              className="flex items-center gap-2 px-6 py-3 border border-slate-500 rounded-2xl hover:border-cyan-400 hover:scale-105 transition-transform"
            >
              <Download size={18} /> Download Resume
            </a>
          </div>
        </motion.div>
      </section>

      {/* About */}
      <section id="about" className="px-6 md:px-10 py-20 max-w-6xl mx-auto">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          <h3 className="text-3xl flex items-center justify-center font-bold mb-6 relative inline-block group transition-all duration-300 hover:scale-110 hover:font-extrabold">
            About Me
            <span className="absolute left-0 -bottom-1 w-0 h-[3px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
          </h3>
          <p className="text-slate-300 leading-relaxed text-sm md:text-base">
            I am a passionate frontend developer skilled in HTML, CSS,
            JavaScript, and React. I focus on creating clean UI, smooth
            animations, and responsive layouts that provide great user
            experience. I am actively looking for entry-level or internship
            opportunities where I can contribute and grow.
          </p>
        </motion.div>
      </section>

      {/* Skills */}
      <section id="skills" className="px-6 md:px-10 py-20 bg-white/5 backdrop-blur-sm">
        <h3 className="text-3xl font-bold text-center mb-12 relative inline-block group transition-all duration-300 hover:scale-110 hover:font-extrabold">
          Skills
          <span className="absolute left-0 -bottom-1 w-0 h-[3px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5 max-w-5xl mx-auto">
          {[
            "HTML",
            "CSS",
            "JavaScript",
            "React",
            "Tailwind",
            "Git",
            "Responsive Design",
            "Animations",
          ].map((skill, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              whileHover={{
                scale: 1.18,
                rotateY: 14,
                boxShadow: "0px 0px 30px rgba(34,211,238,0.6)",
              }}
              className="p-5 md:p-6 bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl text-center shadow-xl border border-slate-700 cursor-pointer"
            >
              <span className="font-semibold">{skill}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Projects */}
<section id="projects" className="px-6 md:px-10 py-20 max-w-6xl mx-auto">
  <h3 className="text-3xl font-bold mb-12 text-center relative inline-block group transition-all duration-300 hover:scale-110 hover:font-extrabold">
    Projects
    <span className="absolute left-0 -bottom-1 w-0 h-[3px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
  </h3>

  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
    
    {/* Project 1 */}
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      whileHover={{ y: -14, rotateX: 8, scale: 1.04 }}
      className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl shadow-2xl border border-slate-700"
    >
      <h4 className="text-xl font-semibold mb-3">
        E-Commerce Website
      </h4>
      <p className="text-slate-400 text-sm mb-4 leading-relaxed">
        Developed a responsive e-commerce user interface using React and React Router, focusing on clean design and component reusability. Designed product listing cards, login and signup pages, and consistent navigation with a modern UI.
      </p>

      <div className="flex gap-4 text-sm flex-wrap">
        <a href="http://e-commerce-beta-three-46.vercel.app" className="flex items-center gap-1 text-cyan-400 hover:underline">
          <ExternalLink size={16}/> Live
        </a>
        <a href="https://github.com/Shivambare/E-Commerce" className="flex items-center gap-1 text-cyan-400 hover:underline">
          <Github size={16}/> Code
        </a>
      </div>
    </motion.div>

    {/* Project 2 */}
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      whileHover={{ y: -14, rotateX: 8, scale: 1.04 }}
      className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl shadow-2xl border border-slate-700"
    >
      <h4 className="text-xl font-semibold mb-3">
        BeCafe - Cafe Website
      </h4>
      <p className="text-slate-400 text-sm mb-4 leading-relaxed">
        Developed a fully responsive aesthetic café website using React, Vite, featuring multi-page navigation (Home, About, Menu, Feedback). Implemented modern UI components, hover animations, background images, and customer rating sections to enhance user experience.
      </p>

      <div className="flex gap-4 text-sm flex-wrap">
        <a href="http://react-vite-deploy-five-psi.vercel.app" className="flex items-center gap-1 text-cyan-400 hover:underline">
          <ExternalLink size={16}/> Live
        </a>
        <a href="https://github.com/Shivambare/react-vite-deploy" className="flex items-center gap-1 text-cyan-400 hover:underline">
          <Github size={16}/> Code
        </a>
      </div>
    </motion.div>

    {/* Project 3 */}
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      whileHover={{ y: -14, rotateX: 8, scale: 1.04 }}
      className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl shadow-2xl border border-slate-700"
    >
      <h4 className="text-xl font-semibold mb-3">
        Mega-Blog Platform (Ongoing)
      </h4>
      <p className="text-slate-400 text-sm mb-4 leading-relaxed">
       Built a modern blogging platform using React and Appwrite, allowing users to sign up, log in, and manage blog posts securely. Used Redux Toolkit for state management and Tailwind CSS to create a clean, responsive user interface. Strengthened practical skills in routing, authentication, and real-world project structure.
      </p>

      <div className="flex gap-4 text-sm flex-wrap">
        <a href="#" className="flex items-center gap-1 text-cyan-400 hover:underline">
          <ExternalLink size={16}/> Live
        </a>
        <a href="#" className="flex items-center gap-1 text-cyan-400 hover:underline">
          <Github size={16}/> Code
        </a>
      </div>
    </motion.div>

  </div>
</section>

      {/* Education */}
      <section id="education" className="px-6 md:px-10 py-20 bg-white/5 backdrop-blur-sm">
        <h3 className="text-3xl font-bold text-center mb-10 relative inline-block group transition-all duration-300 hover:scale-110 hover:font-extrabold">
          Education
          <span className="absolute left-0 -bottom-1 w-0 h-[3px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
        </h3>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          whileHover={{ scale: 1.05 }}
          className="max-w-3xl mx-auto bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-2xl border border-slate-700 shadow-xl"
        >
          <h4 className="text-xl font-semibold">
            Gharda Institute of Technology
          </h4>
          <p className="text-slate-400">B.E Computer Engineering</p>
          <p className="text-slate-500 text-sm">2021 - 2025</p>
        </motion.div>
        <br />
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          whileHover={{ scale: 1.05 }}
          className="max-w-3xl mx-auto bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-2xl border border-slate-700 shadow-xl"
        > 
          <h4 className="text-xl font-semibold">
            Higher Secondary Certificate (HSC)
          </h4>
          <p className="text-slate-400">Suresh Damodar Gadre </p>
          <p className="text-slate-500 text-sm">2019 - 2021</p>
        </motion.div>
        <br />
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          whileHover={{ scale: 1.05 }}
          className="max-w-3xl mx-auto bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-2xl border border-slate-700 shadow-xl"
        > 
          <h4 className="text-xl font-semibold">
            Secondary School Certificate
          </h4>
          <p className="text-slate-400">United English School </p>
          <p className="text-slate-500 text-sm">2019 </p>
        </motion.div>
      </section>

     {/* Certificates */}
<section className="px-6 md:px-10 py-20 max-w-6xl mx-auto">
  <h3 className="text-3xl font-bold text-center mb-10 relative inline-block group transition-all duration-300 hover:scale-110 hover:font-extrabold">
    Certificates
    <span className="absolute left-0 -bottom-1 w-0 h-[3px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
  </h3>

  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

    {/* Certificate 1 */}
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      whileHover={{ scale: 1.1 }}
      className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl border border-slate-700"
    >
      <h4 className="font-semibold mb-2"> Persistence Technology (DWD) </h4>
      <a
        href="https://www.linkedin.com/posts/shiv-ambare_learning-certifications-webdevelopment-activity-7406686749004890112-fcYH?utm_source=share&utm_medium=member_desktop&rcm=ACoAAErI2SoBqmT4Pgrz_5WDvQM7qrTGFhQxKhk"
        className="text-cyan-400 text-sm hover:underline"
      >
        View Certificate
      </a>
    </motion.div>

    {/* Certificate 2 */}
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      whileHover={{ scale: 1.1 }}
      className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl border border-slate-700"
    >
      <h4 className="font-semibold mb-2">TCS iON Career Edge - Young Professional - TCS</h4>
      <a
        href="https://www.linkedin.com/posts/shiv-ambare_tcs-activity-7279592014919192576-p_mA?utm_source=share&utm_medium=member_desktop&rcm=ACoAAErI2SoBqmT4Pgrz_5WDvQM7qrTGFhQxKhk"
        className="text-cyan-400 text-sm hover:underline"
      >
        View Certificate
      </a>
    </motion.div>

    {/* Certificate 3 */}
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      whileHover={{ scale: 1.1 }}
      className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl border border-slate-700"
    >
      <h4 className="font-semibold mb-2">AI For Student Building AI Model - NXTWAVE</h4>
      <a
        href="https://www.linkedin.com/posts/shiv-ambare_nextwave-activity-7279596066893684736-dTSQ?utm_source=share&utm_medium=member_desktop&rcm=ACoAAErI2SoBqmT4Pgrz_5WDvQM7qrTGFhQxKhk"
        className="text-cyan-400 text-sm hover:underline"
      >
        View Certificate
      </a>
    </motion.div>

  </div>
</section>

      {/* Contact */}
      <section id="contact" className="px-6 md:px-10 py-20 bg-white/5 backdrop-blur-sm">
        <h3 className="text-3xl font-bold text-center mb-10 relative inline-block group transition-all duration-300 hover:scale-110 hover:font-extrabold">
          Contact Me
          <span className="absolute left-0 -bottom-1 w-0 h-[3px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
        </h3>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="max-w-2xl mx-auto text-center"
        >
          <p className="text-slate-300 mb-6 text-sm md:text-base">
            I am available for frontend developer internship and entry-level
            roles. Feel free to contact me.
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            <a
              href="mailto:shivambare0025@gmail.com" 
              className="p-4 bg-slate-900 rounded-2xl hover:bg-slate-700 hover:scale-110 transition-transform"
            >
              <Mail />
            </a>
            <a
              href="https://www.linkedin.com/in/shiv-ambare/"
              className="p-4 bg-slate-900 rounded-2xl hover:bg-slate-700 hover:scale-110 transition-transform"
            >
              <Linkedin />
            </a>
            <a
              href="https://github.com/Shivambare"
              className="p-4 bg-slate-900 rounded-2xl hover:bg-slate-700 hover:scale-110 transition-transform"
            >
              <Github />
            </a>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 text-slate-400 text-sm">
        © {new Date().getFullYear()} Shiv Ambare. Built with React.
      </footer>
    </div>
  );
}
