import { motion } from "motion/react";
import { ArrowDown, Sparkles, Github, Linkedin, Instagram } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const PROFILE_IMG = `${import.meta.env.BASE_URL}profile.jpeg`;

const socials = [
  { icon: <Github className="w-4 h-4" />, href: "https://github.com/mrshandaulia" },
  { icon: <Linkedin className="w-4 h-4" />, href: "https://linkedin.com/in/marshandaulia" },
  { icon: <Instagram className="w-4 h-4" />, href: "https://instagram.com/mrshndaulia" },
];

const stats = [
  { value: "20+", label: "Projects Done" },
  { value: "3+", label: "Years Exp." },
  { value: "1", label: "Clients" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center relative overflow-hidden bg-white pt-24"
    >
      {/* Background decorations */}
      <div
        className="absolute top-0 right-0 w-2/3 h-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 80% at 100% 20%, rgba(255,20,147,0.07) 0%, transparent 60%)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-1/2 h-2/3 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 0% 100%, rgba(255,179,217,0.12) 0%, transparent 60%)",
        }}
      />
      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, #ff1493 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-10 sm:gap-12 lg:gap-20 items-center relative z-10 py-10">
        {/* LEFT — Text content */}
        <div className="order-2 md:order-1 md:pl-8 lg:pl-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#ff1493]/10 text-[#ff1493] rounded-full text-sm">
              <Sparkles className="w-4 h-4" />
              Available for work
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            <h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-5 leading-tight"
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
            >
              Hi, I'm <br />
              <span className="text-[#ff1493]">Marshanda Aulia</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="text-lg text-gray-500 mb-8 max-w-md leading-relaxed"
          >
            Informatics student focused on data analytics, data processing, and
            artificial intelligence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-10"
          >
            <a
              href="#projects"
              className="w-full sm:w-auto text-center px-8 py-3 bg-[#ff1493] text-white rounded-full hover:bg-[#e01183] transition-colors shadow-lg"
              style={{ boxShadow: "0 8px 24px rgba(255,20,147,0.35)" }}
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="w-full sm:w-auto text-center px-8 py-3 border-2 border-black text-black rounded-full hover:bg-black hover:text-white transition-colors"
            >
              Contact Me
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex items-center justify-between sm:justify-start gap-3 sm:gap-6 mb-10"
          >
            {stats.map((s, i) => (
              <div key={s.label} className="flex items-center gap-3 sm:gap-6">
                <div>
                  <p
                    className="text-3xl text-[#ff1493]"
                    style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
                  >
                    {s.value}
                  </p>
                  <p className="text-xs text-gray-400">{s.label}</p>
                </div>
                {i < stats.length - 1 && (
                  <div className="w-px h-10 bg-gray-200" />
                )}
              </div>
            ))}
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.85 }}
            className="flex gap-3"
          >
            {socials.map((s, i) => (
              <motion.a
                key={i}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-[#ff1493] hover:text-[#ff1493] transition-colors bg-white shadow-sm"
              >
                {s.icon}
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* RIGHT — Profile photo frame */}
        <div className="order-1 md:order-2 flex justify-center items-center">
          <div className="relative flex items-center justify-center w-[280px] h-[320px] sm:w-[340px] sm:h-[380px]">
            {/* Rotating outer ring */}
            <motion.div
              className="absolute"
              style={{
                inset: -28,
                border: "1.5px dashed rgba(255,20,147,0.25)",
                borderRadius: 56,
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            />

            {/* Inner glow ring */}
            <motion.div
              className="absolute"
              style={{
                inset: -10,
                border: "1px dashed rgba(255,179,217,0.5)",
                borderRadius: 44,
              }}
              animate={{ rotate: -360 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            />

            {/* Pink tilt-behind block */}
            <div
              className="absolute inset-0 rounded-3xl"
              style={{
                background: "linear-gradient(135deg, #ff1493, #ffb3d9)",
                transform: "rotate(5deg) scale(0.95)",
                borderRadius: 32,
                opacity: 0.8,
              }}
            />

            {/* White inner frame */}
            <div
              className="absolute inset-0 rounded-3xl bg-white"
              style={{ borderRadius: 28, border: "4px solid white" }}
            />

            {/* Photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 140 }}
              className="absolute inset-0 overflow-hidden"
              style={{ borderRadius: 26 }}
            >
              <ImageWithFallback
                src={PROFILE_IMG}
                alt="Profile"
                className="w-full h-full object-cover"
              />
              {/* Bottom gradient overlay */}
              <div
                className="absolute bottom-0 left-0 right-0"
                style={{
                  height: "35%",
                  background:
                    "linear-gradient(to top, rgba(255,20,147,0.45), transparent)",
                }}
              />
              {/* Name tag at bottom */}
              <div className="absolute bottom-4 left-0 right-0 flex justify-center">
                <div className="bg-white/90 backdrop-blur-sm rounded-xl px-4 py-1.5 shadow-lg">
                  <p
                    className="text-sm text-black"
                    style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600 }}
                  >
                    Marshanda Aulia Saroinsong
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Data analytics badge */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9 }}
              className="absolute -right-3 sm:-right-16 top-10 bg-white rounded-2xl px-3 sm:px-4 py-2 sm:py-2.5 shadow-xl border border-gray-100"
              style={{ zIndex: 10 }}
            >
              <p className="text-xs font-medium text-gray-500"></p>
              <p className="text-sm font-semibold">Data Analytics</p>
            </motion.div>

            {/* Floating badge: Designer */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.1 }}
              className="absolute -left-3 sm:-left-16 bottom-16 bg-black text-white rounded-2xl px-3 sm:px-4 py-2 sm:py-2.5 shadow-xl"
              style={{ zIndex: 10 }}
            >
              <p className="text-xs text-gray-400"></p>
              <p className="text-sm font-semibold">AI &amp; Computer Vision</p>
            </motion.div>

            {/* Floating badge: Open to work */}
            {/* <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3 }}
              className="absolute -bottom-5 right-6 bg-[#ff1493] text-white rounded-2xl px-4 py-2 shadow-xl"
              style={{ zIndex: 10 }}
            >
              <p className="text-sm font-medium">Open to Work</p>
            </motion.div> */}

            {/* Decorative dots */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="absolute -top-3 -left-3"
            >
              <div className="grid grid-cols-3 gap-1.5">
                {[...Array(9)].map((_, i) => (
                  <div
                    key={i}
                    className="w-1.5 h-1.5 rounded-full bg-[#ff1493]"
                    style={{ opacity: 0.3 + (i % 3) * 0.2 }}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.a
          href="#about"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="flex flex-col items-center gap-1 text-gray-400 hover:text-[#ff1493] transition-colors"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ArrowDown className="w-5 h-5" />
        </motion.a>
      </motion.div>
    </section>
  );
}
