import { motion } from "motion/react";
import { BarChart3, BrainCircuit, Leaf, Smartphone } from "lucide-react";

const projects = [
  {
    title: "Cafe Sales Performance Analysis",
    period: "Nov 2026",
    icon: <BarChart3 className="w-12 h-12" />,
    description:
      "Cleaned, validated, and processed 10,000 sales records using Excel and Power Query. Analyzed revenue trends and product performance with EDA, PivotTables, and business KPIs to produce actionable recommendations.",
    tags: ["Excel", "Power Query", "EDA", "KPI Analysis"],
    accent: "#ff1493",
    featured: false,
  },
  {
    title: "Breast Tumor Detection Website",
    period: "Jun – Nov 2026",
    icon: <BrainCircuit className="w-12 h-12" />,
    description:
      "Prepared image datasets and trained computer vision models, achieving 93% classification accuracy. Integrated the model into an AI-powered web app with Gemini summarization and chatbot features while coordinating a two-member research team.",
    tags: ["Computer Vision", "Image Classification", "Gemini API", "AI Chatbot"],
    accent: "#8b5cf6",
    featured: true,
  },
  {
    title: "HeroSteps",
    period: "Feb – May 2026",
    icon: <Smartphone className="w-12 h-12" />,
    description:
      "Led a three-member team building a mobile app that turns walking and running activity into points for food donations. Contributed UI and backend features and prepared a Business Model Canvas.",
    tags: ["Mobile Application", "UI", "Backend", "Business Model Canvas"],
    accent: "#ff1493",
    featured: false,
  },
  {
    title: "ZeaScan",
    period: "Sep – Nov 2026",
    icon: <Leaf className="w-12 h-12" />,
    description:
      "Collected, cleaned, and preprocessed 2,700 corn leaf images for model development. Trained and evaluated classification models with approximately 70% accuracy, then integrated one into a real-time web application for corn leaf disease detection.",
    tags: ["Data Mining", "Image Processing", "Classification", "Web Application"],
    accent: "#16a34a",
    featured: false,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-28 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div
        className="absolute bottom-0 left-0 w-1/2 h-1/2 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 0% 100%, rgba(255,20,147,0.05) 0%, transparent 70%)",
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
            What I've built
          </span>
          <h2
            className="text-4xl md:text-5xl text-black"
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
          >
            Featured <span className="text-[#ff1493]">Projects</span>
          </h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">
            Academic and certification projects across data analytics, AI, and mobile development.
          </p>
        </motion.div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="group relative bg-white rounded-3xl overflow-hidden border border-gray-100 hover:border-[#ff1493]/30 hover:shadow-xl transition-all"
              style={{ boxShadow: "0 2px 20px rgba(0,0,0,0.06)" }}
            >
              <div
                className="relative h-52 overflow-hidden flex items-center justify-center text-white"
                style={{
                  background: `linear-gradient(135deg, ${project.accent}, #111827)`,
                }}
              >
                <div className="absolute -right-8 -top-10 w-48 h-48 rounded-full border border-white/15" />
                <div className="absolute -left-10 -bottom-24 w-56 h-56 rounded-full border border-white/10" />
                <div className="relative flex flex-col items-center gap-3">
                  <div className="text-white/90">{project.icon}</div>
                  <span className="text-xs tracking-[0.2em] uppercase text-white/70">
                    {project.period}
                  </span>
                </div>

                {/* Featured badge */}
                {project.featured && (
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-[#ff1493] text-white text-xs rounded-full shadow-md">
                      ✨ Featured
                    </span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-5 sm:p-6">
                <div className="mb-2">
                  <h3
                    className="text-xl text-black"
                    style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600 }}
                  >
                    {project.title}
                  </h3>
                </div>

                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-[#ff1493]/8 text-[#ff1493] rounded-full text-xs border border-[#ff1493]/15"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
