import { motion } from "motion/react";
import { BarChart3, BrainCircuit, Users, BriefcaseBusiness } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const ABOUT_IMG = `${import.meta.env.BASE_URL}profile.jpeg`;

const traits = [
  {
    icon: <BarChart3 className="w-5 h-5" />,
    title: "Data Analytics",
    description: "Turning prepared datasets into useful insights",
    color: "bg-[#ff1493]/10 text-[#ff1493]",
  },
  {
    icon: <BrainCircuit className="w-5 h-5" />,
    title: "AI & Computer Vision",
    description: "Developing classification models and AI applications",
    color: "bg-[#ff1493]/10 text-[#ff1493]",
  },
  {
    icon: <Users className="w-5 h-5" />,
    title: "Team Leadership",
    description: "Leading project teams and coordinating event teams",
    color: "bg-[#ff1493]/10 text-[#ff1493]",
  },
  {
    icon: <BriefcaseBusiness className="w-5 h-5" />,
    title: "Collaboration",
    description: "Working across teams and with external stakeholders",
    color: "bg-[#ff1493]/10 text-[#ff1493]",
  },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-black py-20 text-white transition-colors duration-300 sm:py-28">
      {/* Background decoration */}
      <div
        className="absolute top-0 left-0 w-full h-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 60% at 5% 50%, rgba(255,20,147,0.07) 0%, transparent 60%)",
        }}
      />
      <div
        className="absolute right-0 bottom-0 w-72 h-72 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(255,179,217,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="container mx-auto px-4 sm:px-6">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block text-[#ff1493] text-sm tracking-widest uppercase mb-3">
            Get to know me
          </span>
          <h2
            className="text-4xl md:text-5xl"
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
          >
            About <span className="text-[#ff1493]">Me</span>
          </h2>
        </motion.div>

        {/* Two-column layout */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center mb-16 sm:mb-20">
          {/* LEFT — Polaroid photo frame */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Decorative dots behind */}
              <div
                className="absolute -top-6 -left-6 pointer-events-none"
                style={{ zIndex: 0 }}
              >
                <div className="grid grid-cols-4 gap-2">
                  {[...Array(16)].map((_, i) => (
                    <div
                      key={i}
                      className="w-1.5 h-1.5 rounded-full bg-[#ff1493]"
                      style={{ opacity: 0.2 + (i % 4) * 0.15 }}
                    />
                  ))}
                </div>
              </div>

              {/* Pink accent block behind photo */}
              <div
                className="absolute inset-0 bg-gradient-to-br from-[#ff1493] to-[#ffb3d9] rounded-2xl"
                style={{ transform: "rotate(4deg) scale(1.03)" }}
              />

              {/* Polaroid frame */}
              <motion.div
                whileHover={{ rotate: 0 }}
                initial={{ rotate: -2 }}
                className="relative bg-white p-4 pb-16 rounded-2xl shadow-2xl"
                style={{ transform: "rotate(-2deg)", zIndex: 1 }}
              >
                <div className="w-64 h-72 md:w-72 md:h-80 overflow-hidden rounded-xl">
                  <ImageWithFallback
                    src={ABOUT_IMG}
                    alt="About me"
                    className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
                  />
                </div>
                {/* Polaroid caption strip */}
                <div className="absolute bottom-0 left-0 right-0 h-14 flex flex-col items-center justify-center">
                  <p
                    className="text-black text-sm"
                    style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic" }}
                  >
                    That's me!
                  </p>
                  <div className="flex gap-1 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="w-1 h-1 rounded-full bg-[#ff1493]" />
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Experience badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, type: "spring" }}
                className="absolute -bottom-8 -right-2 sm:-right-8 w-24 h-24 bg-[#ff1493] rounded-full flex flex-col items-center justify-center shadow-xl"
                style={{ zIndex: 2 }}
              >
                <p
                  className="text-white text-2xl"
                  style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, lineHeight: 1 }}
                >
                  Data
                </p>
                <p className="text-white/80 text-xs text-center">&amp; AI<br />Focus</p>
              </motion.div>
            </div>
          </motion.div>

          {/* RIGHT — Bio text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3
              className="text-3xl mb-5 text-white"
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600 }}
            >
              I turn data into<br />
              <span className="text-[#ff1493]">meaningful insights</span>
            </h3>

            <p className="text-gray-400 mb-4 leading-relaxed">
              I&apos;m a Computer Science graduate from Universitas Klabat with a
              strong foundation in software development, artificial intelligence,
              and data analytics. Through academic and project work, I develop
              AI-powered applications, build machine learning models, process
              datasets, and integrate REST APIs into web-based systems.
            </p>
            <p className="text-gray-400 mb-8 leading-relaxed">
              I work with Python, SQL, database systems, and modern development
              tools. I bring analytical thinking, problem-solving, and leadership
              to technical projects and cross-functional collaboration.
            </p>

            <a
              href="#experience"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 text-white rounded-full hover:bg-[#ff1493] hover:border-[#ff1493] transition-all group"
            >
              <BriefcaseBusiness className="w-4 h-4 group-hover:scale-110 transition-transform" />
              Leadership Experience
            </a>
          </motion.div>
        </div>

        {/* Traits grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
          {traits.map((trait, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="p-6 rounded-2xl border border-white/8 bg-white/4 backdrop-blur-sm hover:border-[#ff1493]/40 transition-all"
            >
              <div className={`inline-flex p-2.5 rounded-xl mb-4 ${trait.color}`}>
                {trait.icon}
              </div>
              <h4 className="text-white mb-1">{trait.title}</h4>
              <p className="text-gray-500 text-sm">{trait.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
