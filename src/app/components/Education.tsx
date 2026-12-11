import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  GraduationCap,
  Award,
  Calendar,
  MapPin,
  X,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path}`;
const CAMPUS_IMG_1 = publicAsset("campus1.jpeg");
const CAMPUS_IMG_2 = publicAsset("campus2.jpeg"); // Pastikan Anda menambahkan file campus2.jpeg di folder public

type EducationRecord = {
  year: string;
  degree: string;
  school: string;
  location?: string;
  description: string;
  icon: ReactNode;
  tags: string[];
  accent: string;
};

const education: EducationRecord[] = [
  {
    year: "Aug 2023 – Dec 2026",
    degree: "Bachelor of Informatics – Computer Science",
    school: "Universitas Klabat",
    description: "Cumulative GPA: 3.92/4.00",
    icon: <GraduationCap className="w-5 h-5" />,
    tags: ["Data Analytics", "Data Processing", "Artificial Intelligence"],
    accent: "#ff1493",
  },
  {
    year: "2020 – 2023",
    degree: "Science",
    school: "SMAN 9 BINSUS MANADO",
    location: "Manado, North Sulawesi, Indonesia",
    description:
      "Specialize in subjects within the science department with a focus on mathematics and natural and human sciences.",
    icon: <Award className="w-5 h-5" />,
    tags: ["Mathematics", "Science"],
    accent: "#000",
  },
];

type Certification = {
  name: string;
  issuer: string;
  image?: string;
  pdf?: {
    url: string;
    cover: string;
  };
};

const certifications: Certification[] = [
  {
    name: "Certificate of Competence in Data Analyst",
    issuer: "Specialskills",
    pdf: {
      url: publicAsset("certificate-data-analyst.pdf"),
      cover: publicAsset("certificate-data-analyst-cover.png"),
    },
  },
  {
    name: "Junior Network Administrator",
    issuer: "Badan Nasional Sertifikasi Profesi (BNSP)",
    image: publicAsset("cert-juniornet.jpeg"),
  },
  {
    name: "Adobe Certified Professional in Visual Design Using Adobe Photoshop",
    issuer: "Adobe",
    image: publicAsset("cert-adobe.jpg"),
  },
];

export default function Education() {
  const [selectedCert, setSelectedCert] = useState<string | null>(null);

  return (
    <section id="education" className="py-20 sm:py-28 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div
        className="absolute top-0 right-0 w-1/2 h-1/2 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 100% 0%, rgba(255,20,147,0.05) 0%, transparent 70%)",
        }}
      />
      {/* Grid lines decoration */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#ff1493 1px, transparent 1px), linear-gradient(90deg, #ff1493 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="container mx-auto px-4 sm:px-6">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block text-[#ff1493] text-sm tracking-widest uppercase mb-3">
            My journey
          </span>
          <h2
            className="text-4xl md:text-5xl text-black"
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
          >
            Education &amp; <span className="text-[#ff1493]">Learning</span>
          </h2>
        </motion.div>

        {/* Main layout: timeline + campus photo */}
        <div className="grid md:grid-cols-3 gap-10 mb-16 items-start">
          {/* Timeline — left 2 cols */}
          <div className="md:col-span-2 md:pt-12">
            <div className="relative">
              {/* Vertical timeline line */}
              <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#ff1493] via-[#ff1493]/40 to-transparent" />

              {education.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="relative flex gap-4 sm:gap-8 mb-8 sm:mb-10 last:mb-0"
                >
                  {/* Timeline dot */}
                  <div className="relative flex-shrink-0">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.15 + 0.1, type: "spring" }}
                      className="w-10 h-10 rounded-full bg-[#ff1493] flex items-center justify-center text-white shadow-lg"
                      style={{ boxShadow: "0 0 0 4px rgba(255,20,147,0.15)" }}
                    >
                      {item.icon}
                    </motion.div>
                  </div>

                  {/* Card */}
                  <motion.div
                    whileHover={{ x: 4 }}
                    className="flex-1 min-w-0 bg-white border border-gray-100 rounded-2xl p-4 sm:p-6 shadow-sm hover:shadow-md hover:border-[#ff1493]/20 transition-all"
                  >
                    {/* Header */}
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                      <div>
                        <h3
                          className="text-xl text-black"
                          style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600 }}
                        >
                          {item.degree}
                        </h3>
                        <p className="text-[#ff1493] text-sm font-medium">{item.school}</p>
                      </div>
                      <div className="text-right">
                        <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#ff1493]/10 text-[#ff1493] rounded-full text-xs">
                          <Calendar className="w-3 h-3" />
                          {item.year}
                        </span>
                      </div>
                    </div>

                    {item.location && (
                      <div className="flex items-center gap-1 text-gray-400 text-sm mb-3">
                        <MapPin className="w-3.5 h-3.5" />
                        {item.location}
                      </div>
                    )}

                    <p className="text-gray-500 text-sm leading-relaxed mb-4">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag, j) => (
                        <span
                          key={j}
                          className="px-3 py-1 text-xs rounded-full bg-gray-50 text-gray-600 border border-gray-100"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Campus photo + Certifications */}
          <div className="flex flex-col gap-6">
            {/* Campus photo frame */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              {/* Pink accent behind */}
              <div
                className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#ff1493] to-[#ffb3d9]"
                style={{ transform: "rotate(-3deg) scale(1.04)" }}
              />
              <div className="relative bg-white p-3 rounded-2xl shadow-xl overflow-hidden">
                <div className="h-64 relative rounded-xl group bg-gray-50/50">
                  {/* Image 1 (Back/Left) */}
                  <div className="absolute top-0 left-0 w-[80%] h-[85%] rounded-xl overflow-hidden shadow-sm transform transition-transform duration-500 group-hover:-rotate-1 group-hover:scale-105 z-10">
                    <ImageWithFallback
                      src={CAMPUS_IMG_1}
                      alt="Campus view 1"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {/* Image 2 (Front/Right) - Made smaller */}
                  <div className="absolute bottom-2 right-2 w-[45%] h-[55%] rounded-xl overflow-hidden shadow-2xl border-[3px] border-white transform transition-transform duration-500 group-hover:rotate-3 group-hover:scale-110 z-20">
                    <ImageWithFallback
                      src={CAMPUS_IMG_2}
                      alt="Campus view 2"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="p-3 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-[#ff1493]" />
                  <p
                    className="text-sm text-gray-600"
                    style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic" }}
                  >
                    My university campus 
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-black rounded-2xl p-6 text-white"
            >
              <h4
                className="text-white mb-5"
                style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600 }}
              >
                Certifications 🎖️
              </h4>
              <div className="space-y-4">
                {certifications.map((cert, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="flex items-start gap-4 pb-4 border-b border-white/8 last:border-0 last:pb-0"
                  >
                    {cert.image ? (
                      <button
                        type="button"
                        onClick={() => setSelectedCert(cert.image)}
                        aria-label={`View ${cert.name} certificate`}
                        className="w-16 h-12 rounded bg-white/10 overflow-hidden flex-shrink-0 border border-white/20 group/cert relative cursor-pointer"
                      >
                        <ImageWithFallback
                          src={cert.image}
                          alt=""
                          className="w-full h-full object-cover transition-transform duration-300 group-hover/cert:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/cert:opacity-100 transition-opacity flex items-center justify-center">
                          <Sparkles className="w-3 h-3 text-white" />
                        </div>
                      </button>
                    ) : cert.pdf ? (
                      <a
                        href={cert.pdf.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${cert.name} PDF in a new tab`}
                        className="w-16 h-12 rounded bg-white overflow-hidden flex-shrink-0 border border-white/20 block hover:border-[#ff1493] transition-colors"
                      >
                        <img
                          src={cert.pdf.cover}
                          alt={`${cert.name} cover page`}
                          className="w-full h-full object-contain"
                        />
                      </a>
                    ) : (
                      <div className="w-16 h-12 rounded bg-white/10 flex-shrink-0 border border-white/20 flex items-center justify-center">
                        <Award className="w-5 h-5 text-[#ff1493]" />
                      </div>
                    )}

                    <div className="flex-1">
                      <p className="text-sm font-medium leading-tight mb-1">{cert.name}</p>
                      <p className="text-[11px] text-gray-400">{cert.issuer}</p>
                      {cert.pdf && (
                        <a
                          href={cert.pdf.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 mt-1 text-[11px] text-[#ff8ac5] hover:text-white transition-colors"
                        >
                          Open certificate PDF
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Lightbox / Zoom Overlay */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-10"
          >
            <motion.button
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-colors"
            >
              <X className="w-6 h-6" />
            </motion.button>
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl w-full max-h-full flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedCert}
                alt="Certificate Zoom"
                className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl border border-white/10"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
