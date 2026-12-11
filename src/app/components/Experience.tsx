import { motion } from "motion/react";
import { Building2, Calendar, Users } from "lucide-react";

const featuredExperience = {
  role: "Event Division Coordinator",
  organization: "Student Executive Board (BEM)",
  period: "Aug 2025 – Apr 2026",
  description:
    "Organized campus events attended by more than 1,000 participants, leading an 8-member team and coordinating activities with university stakeholders.",
  metrics: [
    { value: "1,000+", label: "Event participants" },
    { value: "8", label: "Team members led" },
  ],
};

const experiences = [
  {
    role: "Treasurer",
    organization: "KGPM Student Association Social Service Committee",
    period: "Aug 2025",
    description:
      "Maintained budget documentation, tracked transactions, prepared financial reports, and supported fundraising activities.",
    highlights: ["Financial reporting", "Fundraising"],
  },
  {
    role: "Public Relations Division Member",
    organization: "Universitas Klabat × Universitas PRISMA Manado Collaboration Event",
    period: "Mar – May 2025",
    description:
      "Supported sponsor outreach and event partnerships while managing organizational social media activities.",
    highlights: ["Sponsor outreach", "Partnerships", "Social media"],
  },
  {
    role: "Assistant Project Manager",
    organization: "Universitas Klabat × FxMedia Singapore Collaboration",
    period: "Feb 2024",
    description:
      "Coordinated approximately 30 members across divisions, monitored task assignments, and helped address operational challenges.",
    highlights: ["~30 members coordinated", "Cross-functional teams"],
  },
  {
    role: "Event Coordinator",
    organization: "91st Graduation Ceremony of Universitas Klabat",
    period: "Jan 2024",
    description:
      "Supported the planning and delivery of a ceremony for approximately 700 graduates, families, lecturers, and university staff.",
    highlights: ["~700 graduates", "Event planning"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28 bg-[#080808] text-white relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 45% 55% at 100% 15%, rgba(255,20,147,0.12) 0%, transparent 65%), radial-gradient(ellipse 45% 55% at 0% 85%, rgba(255,179,217,0.05) 0%, transparent 65%)",
        }}
      />
      <div className="container mx-auto px-4 sm:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block text-[#ff1493] text-sm tracking-widest uppercase mb-3">
            Leadership · teamwork · impact
          </span>
          <h2
            className="text-4xl md:text-5xl"
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
          >
            Organizational <span className="text-[#ff1493]">Experience</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto leading-relaxed">
            A record of bringing people together, supporting meaningful events,
            and moving collaborative projects forward.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative overflow-hidden rounded-3xl border border-[#ff1493]/25 bg-gradient-to-br from-white/[0.09] to-white/[0.025] p-5 sm:p-7 md:p-9 mb-6 shadow-[0_20px_70px_rgba(0,0,0,0.25)]"
          >
            <div className="absolute -right-20 -top-24 w-72 h-72 rounded-full bg-[#ff1493]/10 blur-3xl transition-opacity group-hover:bg-[#ff1493]/15" />
            <div className="absolute left-0 top-8 bottom-8 w-1 rounded-r-full bg-gradient-to-b from-[#ff1493] to-[#ffb3d9]" />
            <div className="relative grid md:grid-cols-[1fr_260px] gap-8 items-center">
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-5">
                  <span className="px-3 py-1 rounded-full bg-[#ff1493]/15 text-[#ff8ac5] text-[11px] tracking-wider uppercase">
                    Featured leadership
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-gray-400">
                    <Calendar className="w-3.5 h-3.5" />
                    {featuredExperience.period}
                  </span>
                </div>
                <h3
                  className="text-2xl md:text-3xl text-white mb-2"
                  style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600 }}
                >
                  {featuredExperience.role}
                </h3>
                <p className="inline-flex items-center gap-2 text-[#ff8ac5] text-sm mb-4">
                  <Building2 className="w-4 h-4" />
                  {featuredExperience.organization}
                </p>
                <p className="text-gray-300 text-sm leading-relaxed max-w-2xl">
                  {featuredExperience.description}
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-1 gap-3">
                {featuredExperience.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-white/10 bg-black/30 px-4 py-4"
                  >
                    <div className="flex items-center gap-2 text-[#ff8ac5] mb-1">
                      <Users className="w-4 h-4" />
                      <span className="text-2xl font-semibold">{metric.value}</span>
                    </div>
                    <p className="text-xs text-gray-400">{metric.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.article>

          <div className="grid md:grid-cols-2 gap-5">
            {experiences.map((item, index) => (
              <motion.article
                key={item.role}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="group relative overflow-hidden p-5 sm:p-6 rounded-2xl border border-white/[0.09] bg-white/[0.035] hover:bg-white/[0.06] hover:border-[#ff1493]/35 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-[#ff1493]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-4">
                  <Calendar className="w-3.5 h-3.5" />
                  {item.period}
                </div>
                <h3 className="text-lg text-white font-semibold mb-2">{item.role}</h3>
                <p className="flex items-start gap-2 text-[#ff8ac5] text-sm leading-relaxed mb-4">
                  <Building2 className="w-4 h-4 mt-0.5 shrink-0" />
                  {item.organization}
                </p>
                <p className="text-sm text-gray-400 leading-relaxed mb-5">{item.description}</p>
                <div className="flex flex-wrap gap-2">
                  {item.highlights.map((highlight) => (
                    <span
                      key={highlight}
                      className="px-2.5 py-1 rounded-full border border-white/10 bg-white/[0.03] text-[11px] text-gray-300"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
