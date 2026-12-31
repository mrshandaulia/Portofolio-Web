import { motion } from "motion/react";
import { BarChart3, BellRing, BrainCircuit, Leaf, Smartphone } from "lucide-react";

const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

const projects = [
  {
    title: "Cafe Sales Performance Analysis",
    period: "Nov 2026",
    image: publicAsset("dataanalyst.png"),
    imageAlt: "Dashboard analisis penjualan cafe",
    icon: <BarChart3 className="w-12 h-12" />,
    visual: "dashboard",
    status: "Data analyzed",
    description:
      "Cleaned, validated, and processed 10,000 sales records using Excel and Power Query. Analyzed revenue trends and product performance with EDA, PivotTables, and business KPIs to produce actionable recommendations.",
    tags: ["Excel", "Power Query", "EDA", "KPI Analysis"],
    accent: "#ff1493",
    featured: false,
  },
  {
    title: "Earthquake Alert Automation",
    period: "Sep 2026",
    image: publicAsset("project-covers/earthquake-alert.svg"),
    imageAlt: "Visual dashboard monitoring gempa dan notifikasi otomatis",
    icon: <BellRing className="w-12 h-12" />,
    visual: "monitor",
    status: "Monitoring live",
    description:
      "Built an automated earthquake notification system using Jenkins and the BMKG API. Configured minute-level updates and WhatsApp notification delivery through a CI/CD-style monitoring workflow.",
    tags: ["Jenkins", "BMKG API", "WhatsApp", "CI/CD", "DevOps"],
    accent: "#2563eb",
    featured: false,
  },
  {
    title: "Breast Tumor Detection Website",
    period: "Jun – Nov 2026",
    image: publicAsset("breast-cancer.png"),
    imageAlt: "Antarmuka aplikasi deteksi dan klasifikasi tumor payudara",
    icon: <BrainCircuit className="w-12 h-12" />,
    visual: "scan",
    status: "AI model 93%",
    description:
      "Developed an AI-powered web application using computer vision to classify breast tumor images as second-opinion support for anatomical pathologists. Processed datasets and achieved 93% accuracy, then integrated Gemini summarization and chatbot features.",
    tags: ["Computer Vision", "Image Classification", "Gemini API", "AI Chatbot"],
    accent: "#8b5cf6",
    featured: true,
  },
  {
    title: "HeroSteps",
    period: "Feb – May 2026",
    image: publicAsset("herosteps.png"),
    imageAlt: "Antarmuka aplikasi mobile HeroSteps",
    icon: <Smartphone className="w-12 h-12" />,
    visual: "mobile",
    status: "8,420 steps",
    description:
      "Led a three-member team building a mobile app that turns walking and running activity into points for food donations. Contributed UI and backend features and prepared a Business Model Canvas.",
    tags: ["Mobile Application", "UI", "Backend", "Business Model Canvas"],
    accent: "#ff1493",
    featured: false,
  },
  {
    title: "ZeaScan",
    period: "Sep – Nov 2026",
    image: publicAsset("seascan.png"),
    imageAlt: "Antarmuka aplikasi deteksi penyakit daun jagung ZeaScan",
    icon: <Leaf className="w-12 h-12" />,
    visual: "leaf",
    status: "Scan complete",
    description:
      "Collected, cleaned, and preprocessed 2,700 corn leaf images for model development. Trained and evaluated classification models with approximately 70% accuracy, then integrated one into a real-time web application for corn leaf disease detection.",
    tags: ["Data Mining", "Image Processing", "Classification", "Web Application"],
    accent: "#16a34a",
    featured: false,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden bg-white py-20 transition-colors duration-300 dark:bg-[#0d0d0d] sm:py-28">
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
            className="text-4xl text-black md:text-5xl dark:text-white"
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
          >
            Featured <span className="text-[#ff1493]">Projects</span>
          </h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto dark:text-gray-400">
            Academic and certification projects across data analytics, AI, and mobile development.
          </p>
        </motion.div>

        {/* Projects grid */}
        <div className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:gap-7">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8, rotateX: 1.5, rotateY: index % 2 ? -1.5 : 1.5 }}
              style={{ transformPerspective: 900 }}
              className="group relative overflow-hidden rounded-[24px] border border-gray-100 bg-white shadow-[0_8px_35px_rgba(0,0,0,.07)] transition-all hover:border-[#ff1493]/30 hover:shadow-[0_24px_70px_rgba(255,20,147,.14)] sm:rounded-[28px] dark:border-white/10 dark:bg-white/[0.035]"
            >
              <div
                className="project-cover relative flex h-[208px] overflow-hidden items-center justify-center text-white bg-gray-900 sm:h-52"
              >
                <motion.img
                  src={project.image}
                  alt={project.imageAlt}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  animate={{ scale: [1.025, 1.065, 1.025], x: [0, 4, 0] }}
                  transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
                />
                <div className="project-cover-vignette absolute inset-0" />
                <div className="project-cover-grain absolute inset-0 opacity-[0.14]" />
                <div className="project-cover-shine absolute inset-0" />
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    background: `linear-gradient(135deg, ${project.accent} 0%, transparent 70%)`,
                  }}
                />

                {project.visual === "monitor" && (
                  <>
                    <motion.div
                      className="project-pulse-ring absolute left-[58%] top-[48%]"
                      animate={{ scale: [0.7, 1.8], opacity: [0.8, 0] }}
                      transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
                    />
                    <motion.div
                      className="project-pulse-ring project-pulse-ring-delay absolute left-[58%] top-[48%]"
                      animate={{ scale: [0.7, 1.8], opacity: [0.8, 0] }}
                      transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut", delay: 1.2 }}
                    />
                  </>
                )}

                {project.visual === "scan" && (
                  <div className="project-ai-frame absolute left-[26%] top-[24%] h-[52%] w-[48%]">
                    <motion.span
                      className="project-ai-line absolute left-0 right-0"
                      animate={{ top: ["8%", "88%", "8%"] }}
                      transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                    />
                  </div>
                )}

                {project.visual === "leaf" && (
                  <div className="project-leaf-frame absolute left-[26%] top-[22%] h-[56%] w-[48%]">
                    <motion.span
                      className="project-leaf-line absolute left-0 right-0"
                      animate={{ top: ["4%", "92%", "4%"] }}
                      transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
                    />
                  </div>
                )}

                {project.visual === "dashboard" && (
                  <div className="project-data-bars absolute bottom-5 left-5 flex h-10 items-end gap-1.5">
                    {[18, 28, 22, 36, 30, 40].map((height, barIndex) => (
                      <motion.span
                        key={barIndex}
                        className="w-1.5 rounded-full bg-white/80"
                        animate={{ height: [height * 0.55, height, height * 0.55] }}
                        transition={{ duration: 2.2, repeat: Infinity, delay: barIndex * 0.12 }}
                      />
                    ))}
                  </div>
                )}

                <div className="absolute right-4 top-3 text-5xl font-bold text-white/[0.07] sm:right-5 sm:top-4 sm:text-7xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                  0{index + 1}
                </div>
                <motion.div
                  whileHover={{ scale: 1.12, rotate: -5 }}
                  className="relative flex flex-col items-center gap-2 sm:gap-3"
                >
                  <div className="project-glass-icon relative grid h-16 w-16 place-items-center rounded-[20px] border border-white/35 bg-white/15 text-white/95 backdrop-blur-md sm:h-20 sm:w-20 sm:rounded-[24px] [&>svg]:h-9 [&>svg]:w-9 sm:[&>svg]:h-12 sm:[&>svg]:w-12">
                    {project.icon}
                  </div>
                  <span className="text-[10px] tracking-[0.16em] uppercase text-white/70 sm:text-xs sm:tracking-[0.2em]">
                    {project.period}
                  </span>
                </motion.div>

                <div className="project-status absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full border border-white/20 bg-black/35 px-2.5 py-1.5 text-[10px] font-medium text-white/90 backdrop-blur-md sm:bottom-4 sm:right-4 sm:gap-2 sm:px-3 sm:py-2 sm:text-[11px]">
                  <span className="project-status-dot relative h-2 w-2 rounded-full bg-emerald-400" />
                  {project.status}
                </div>

                {/* Featured badge */}
                {project.featured && (
                  <div className="absolute left-3 top-3 sm:left-4 sm:top-4">
                    <span className="rounded-full bg-[#ff1493] px-2.5 py-1 text-[10px] text-white shadow-md sm:px-3 sm:text-xs">
                      Featured
                    </span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-4 sm:p-6">
                <div className="mb-2">
                  <h3
                    className="text-xl text-black dark:text-white"
                    style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600 }}
                  >
                    {project.title}
                  </h3>
                </div>

                <p className="text-gray-500 text-sm leading-relaxed mb-4 dark:text-gray-400">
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
