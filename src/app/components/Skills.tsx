import { motion } from "motion/react";

const skillCategories = [
  {
    title: "Data & Analytics",
    emoji: "📊",
    skills: [
      "SQL",
      "PostgreSQL",
      "Microsoft Excel",
      "Power Query",
      "Pandas",
      "Data Cleaning",
      "EDA",
      "KPI Analysis",
      "Data Visualization",
    ],
  },
  {
    title: "AI & Machine Learning",
    emoji: "🧠",
    skills: [
      "Artificial Intelligence",
      "Machine Learning",
      "Computer Vision",
      "PyTorch",
      "Image Classification",
      "Data Processing",
    ],
  },
  {
    title: "Tools & Collaboration",
    emoji: "🤝",
    skills: [
      "Python",
      "Microsoft Office",
      "VS Code",
      "Git",
      "GitHub",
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
      className="py-20 sm:py-28 bg-black text-white relative overflow-hidden"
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
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, #ff1493 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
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
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={catIdx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIdx * 0.15 }}
              className="bg-white/4 backdrop-blur-sm rounded-2xl p-5 sm:p-7 border border-white/8 hover:border-[#ff1493]/30 transition-colors"
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#ff1493]/15 flex items-center justify-center text-xl">
                  {category.emoji}
                </div>
                <h3
                  className="text-xl text-white"
                  style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600 }}
                >
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIdx) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: catIdx * 0.08 + skillIdx * 0.025 }}
                    className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300"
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

          <div className="flex gap-3 flex-wrap justify-center">
            {techBadges.map((badge, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                whileHover={{ scale: 1.1, y: -2 }}
                className="px-4 py-2 rounded-full border border-white/10 text-sm text-gray-400 hover:border-[#ff1493]/40 hover:text-[#ff1493] transition-all cursor-default"
              >
                {badge}
              </motion.span>
            ))}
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
            { value: "10,000", label: "Sales Records Analyzed", icon: "📈" },
            { value: "2,700", label: "Corn Leaf Images Prepared", icon: "🌽" },
            { value: "30", label: "Members Coordinated", icon: "🤝" },
            { value: "1,000+", label: "Campus Event Participants", icon: "🎓" },
          ].map((stat, i) => (
            <div
              key={i}
              className="bg-white/4 rounded-2xl p-5 text-center border border-white/8"
            >
              <div className="text-2xl mb-2">{stat.icon}</div>
              <p
                className="text-3xl text-[#ff1493] mb-1"
                style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
              >
                {stat.value}
              </p>
              <p className="text-gray-400 text-xs">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
