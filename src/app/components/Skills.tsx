import { motion } from "motion/react";
import {
  BarChart3,
  BrainCircuit,
  CheckCircle2,
  Database,
  GraduationCap,
  Target,
  Users,
  Wrench,
} from "lucide-react";

const skillCategories = [
  {
    title: "Data & Analytics",
    icon: <BarChart3 className="h-5 w-5" />,
    accent: "#ff1493",
    skills: [
      "SQL",
      "PostgreSQL",
      "MySQL",
      "Microsoft Excel",
      "Power Query",
      "Pandas",
      "Data Cleaning",
      "EDA",
      "KPI Analysis",
      "Data Visualization",
      "Statistical Analysis",
    ],
  },
  {
    title: "AI & Machine Learning",
    icon: <BrainCircuit className="h-5 w-5" />,
    accent: "#a78bfa",
    skills: [
      "Artificial Intelligence",
      "Machine Learning",
      "Computer Vision",
      "PyTorch",
      "TensorFlow",
      "Image Classification",
      "Data Processing",
      "Deep Learning",
    ],
  },
  {
    title: "Tools & Collaboration",
    icon: <Wrench className="h-5 w-5" />,
    accent: "#67e8f9",
    skills: [
      "Python",
      "JavaScript",
      "React.js",
      "Node.js",
      "REST API",
      "Microsoft Office",
      "VS Code",
      "Git",
      "GitHub",
      "Jenkins",
      "CI/CD",
      "Communication",
      "Teamwork",
      "Leadership",
      "Project Management",
    ],
  },
];

const techBadges = [
  "Statistical Analysis",
  "Data Validation",
  "Business Insights",
  "Critical Thinking",
  "Problem-Solving",
  "Cross-functional Collaboration",
  "Attention to Detail",
  "Adaptability",
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-black py-20 text-white transition-colors duration-300 sm:py-28"
    >
      {/* Background decoration */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 60% at 100% 50%, rgba(255,20,147,0.08) 0%, transparent 60%)",
        }}
      />
      <div
        className="absolute top-0 left-0 w-72 h-72 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(255,179,217,0.06) 0%, transparent 70%)",
        }}
      />
      {/* Dot grid */}
      <motion.div
        className="skills-dot-grid absolute inset-0 pointer-events-none"
        animate={{ backgroundPosition: ["0px 0px", "32px 32px"] }}
        transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute right-[-12rem] top-1/3 h-96 w-96 rounded-full bg-[#ff1493]/[0.055] blur-3xl"
        animate={{ scale: [1, 1.12, 1], x: [0, -18, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-4 sm:px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block text-[#ff1493] text-sm tracking-widest uppercase mb-3">
            What I work with
          </span>
          <h2
            className="text-4xl md:text-5xl"
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
          >
            Skills &amp; <span className="text-[#ff1493]">Expertise</span>
          </h2>
          <p className="text-gray-400 mt-3 max-w-xl mx-auto">
            Skills and tools reflected in my academic, project, and team experience.
          </p>
        </motion.div>

        {/* Skill bars */}
        <div className="grid gap-5 md:grid-cols-3 lg:gap-7 mb-16">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={catIdx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIdx * 0.15 }}
              whileHover={{ y: -8, rotateX: 1.5, rotateY: catIdx % 2 ? -1.5 : 1.5 }}
              style={{ transformPerspective: 900 }}
              className="skill-category group relative overflow-hidden rounded-[24px] border border-white/[0.08] bg-white/[0.045] p-5 backdrop-blur-md sm:p-7"
            >
              <motion.div
                className="absolute -right-16 -top-16 h-40 w-40 rounded-full blur-3xl"
                style={{ backgroundColor: `${category.accent}18` }}
                animate={{ scale: [1, 1.18, 1], opacity: [0.55, 0.9, 0.55] }}
                transition={{ duration: 5 + catIdx, repeat: Infinity, ease: "easeInOut" }}
              />
              <div className="absolute inset-x-0 top-0 h-px opacity-70" style={{ background: `linear-gradient(90deg, transparent, ${category.accent}, transparent)` }} />

              {/* Category header */}
              <div className="relative flex items-center gap-3 mb-6">
                <motion.div
                  className="grid h-11 w-11 place-items-center rounded-[14px] border border-white/10"
                  style={{ backgroundColor: `${category.accent}18`, color: category.accent }}
                  whileHover={{ rotate: -8, scale: 1.08 }}
                >
                  {category.icon}
                </motion.div>
                <h3
                  className="text-xl text-white"
                  style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600 }}
                >
                  {category.title}
                </h3>
              </div>

              <div className="relative flex flex-wrap gap-2">
                {category.skills.map((skill, skillIdx) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: catIdx * 0.08 + skillIdx * 0.025 }}
                    whileHover={{ y: -3, scale: 1.04 }}
                    className="skill-pill cursor-default rounded-full border border-white/[0.09] bg-white/[0.055] px-3 py-1.5 text-xs text-gray-300"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Scrolling tech badges marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="relative overflow-hidden"
        >
          <div className="text-center mb-6">
            <p className="text-gray-500 text-sm tracking-widest uppercase">
              Additional strengths
            </p>
          </div>

          <div className="strength-marquee">
            <div className="strength-track">
              {[...techBadges, ...techBadges].map((badge, i) => (
                <motion.span
                  key={`${badge}-${i}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: (i % techBadges.length) * 0.04 }}
                  whileHover={{ scale: 1.08, y: -2 }}
                  className="strength-pill"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#ff1493]" />
                  {badge}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Project and leadership highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { value: "10,000", label: "Sales Records Analyzed", icon: <Database className="h-5 w-5" /> },
            { value: "2,700", label: "Corn Leaf Images Prepared", icon: <Target className="h-5 w-5" /> },
            { value: "30", label: "Members Coordinated", icon: <Users className="h-5 w-5" /> },
            { value: "1,000+", label: "Campus Event Participants", icon: <GraduationCap className="h-5 w-5" /> },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -6, borderColor: "rgba(255,20,147,.38)" }}
              className="skill-stat relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.04] p-5 text-center"
            >
              <div className="mx-auto mb-3 grid h-10 w-10 place-items-center rounded-xl border border-[#ff1493]/20 bg-[#ff1493]/10 text-[#ff1493]">
                {stat.icon}
              </div>
              <p
                className="text-3xl text-[#ff1493] mb-1"
                style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
              >
                {stat.value}
              </p>
              <p className="text-gray-400 text-xs">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
