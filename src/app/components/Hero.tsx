import { useState, type MouseEvent } from "react";
import { motion } from "motion/react";
import { ArrowDown, Github, Instagram, Linkedin, Sparkles } from "lucide-react";
import SilverSparkles from "./SilverSparkles";

const CHIBI_AVATAR = `${import.meta.env.BASE_URL}marshanda-chibi.png`;

const socials = [
  { icon: Github, href: "https://github.com/mrshandaulia", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com/in/marshandaulia", label: "LinkedIn" },
  { icon: Instagram, href: "https://instagram.com/mrshndaulia", label: "Instagram" },
];

function CuteMarshandaAvatar() {
  return (
    <motion.svg
      viewBox="0 0 500 620"
      role="img"
      aria-label="Ilustrasi chibi lucu Marshanda Aulia"
      className="h-full w-full"
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    >
      <defs>
        <linearGradient id="chibi-jacket" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#252942" />
          <stop offset=".65" stopColor="#15182a" />
          <stop offset="1" stopColor="#090b16" />
        </linearGradient>
        <linearGradient id="chibi-hair" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#30222a" />
          <stop offset=".55" stopColor="#171019" />
          <stop offset="1" stopColor="#0b090e" />
        </linearGradient>
        <linearGradient id="chibi-skin" x1=".15" y1="0" x2=".85" y2="1">
          <stop stopColor="#f6cbb4" />
          <stop offset=".7" stopColor="#efaf94" />
          <stop offset="1" stopColor="#df967f" />
        </linearGradient>
        <filter id="chibi-shadow" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="16" stdDeviation="12" floodColor="#5d3a48" floodOpacity=".18" />
        </filter>
      </defs>

      <motion.g
        animate={{ x: [0, 5, 0], opacity: [0.35, 0.7, 0.35] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <ellipse cx="82" cy="132" rx="8" ry="4" fill="#ff8fbd" transform="rotate(-28 82 132)" />
        <ellipse cx="82" cy="132" rx="8" ry="4" fill="#fff" transform="rotate(62 82 132)" />
        <ellipse cx="418" cy="88" rx="7" ry="3.5" fill="#f4b963" transform="rotate(-20 418 88)" />
        <ellipse cx="418" cy="88" rx="7" ry="3.5" fill="#ff1493" transform="rotate(70 418 88)" />
      </motion.g>

      <ellipse cx="250" cy="592" rx="158" ry="18" fill="#4f3845" opacity=".14" />

      <g filter="url(#chibi-shadow)">
        <motion.g
          animate={{ rotate: [-1, 1.5, -1] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "250px 430px" }}
        >
          <path d="M117 447 C117 390 155 348 250 348 C345 348 383 390 383 447 L371 592 L129 592Z" fill="url(#chibi-jacket)" />
          <path d="M117 447 C86 465 75 520 98 550 C122 566 147 550 157 510Z" fill="#15182a" />
          <path d="M383 447 C414 465 425 520 402 550 C378 566 353 550 343 510Z" fill="#15182a" />
          <path d="M216 353 L250 404 L284 353 L302 369 L278 487 L250 522 L222 487 L198 369Z" fill="#fffaf7" />
          <path d="M198 369 L250 404 L222 487 L170 399Z" fill="#24283d" />
          <path d="M302 369 L250 404 L278 487 L330 399Z" fill="#24283d" />
          <path d="M250 404 L278 487 L250 522 L222 487Z" fill="#181b2c" />
          <path d="M222 487 L250 522 L278 487 L250 592Z" fill="#ececf0" />
          <path d="M250 404 L250 592" fill="none" stroke="#080a12" strokeWidth="3" />
          <circle cx="250" cy="456" r="4" fill="#ff1493" />
        </motion.g>

        <motion.g
          animate={{ rotate: [0, -2.5, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "111px 500px" }}
        >
          <path d="M98 540 C112 510 143 503 166 520 C186 535 194 553 186 566 C178 579 154 575 137 565Z" fill="url(#chibi-skin)" />
        </motion.g>
        <motion.g
          animate={{ rotate: [0, 2.5, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: .2 }}
          style={{ transformOrigin: "389px 500px" }}
        >
          <path d="M402 540 C388 510 357 503 334 520 C314 535 306 553 314 566 C322 579 346 575 363 565Z" fill="url(#chibi-skin)" />
        </motion.g>
        <path d="M135 551 C153 544 177 546 195 559 C202 566 200 575 193 579 C179 586 151 571 135 559Z" fill="url(#chibi-skin)" />
        <path d="M365 551 C347 544 323 546 305 559 C298 566 300 575 307 579 C321 586 349 571 365 559Z" fill="url(#chibi-skin)" />

        <motion.g
          animate={{ rotate: [-1, 1, -1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "250px 350px" }}
        >
          <path d="M130 356 C104 332 113 248 137 189 C154 147 190 124 250 124 C310 124 346 147 363 189 C387 248 396 332 370 356 C344 379 316 329 327 225 C333 172 292 142 250 142 C208 142 167 172 173 225 C184 329 156 379 130 356Z" fill="url(#chibi-hair)" />
          <path d="M139 209 C150 151 195 112 250 112 C305 112 350 151 361 209 C369 245 366 292 356 329 C343 272 338 212 322 177 C300 135 266 121 250 121 C234 121 200 135 178 177 C162 212 157 272 144 329 C134 292 131 245 139 209Z" fill="url(#chibi-hair)" />

          <ellipse cx="250" cy="274" rx="96" ry="112" fill="url(#chibi-skin)" />
          <path d="M158 209 C166 151 203 116 250 116 C297 116 334 151 342 209 C313 174 282 154 250 151 C218 154 187 174 158 209Z" fill="url(#chibi-hair)" />
          <path d="M158 209 C157 172 177 141 203 126 C193 167 184 209 174 248Z" fill="#241923" />
          <path d="M342 209 C343 172 323 141 297 126 C307 167 316 209 326 248Z" fill="#241923" />
          <path d="M188 188 C207 154 226 137 250 129 C232 159 217 191 205 238Z" fill="#392730" opacity=".7" />
          <path d="M312 188 C293 154 274 137 250 129 C268 159 283 191 295 238Z" fill="#392730" opacity=".7" />

          <motion.g
            animate={{ scaleY: [1, 1, .08, 1, 1] }}
            transition={{ duration: 5.4, repeat: Infinity, times: [0, .38, .43, .48, 1], ease: "easeInOut" }}
            style={{ transformOrigin: "250px 270px" }}
          >
            <ellipse cx="208" cy="270" rx="29" ry="21" fill="#fff" />
            <ellipse cx="292" cy="270" rx="29" ry="21" fill="#fff" />
            <circle cx="211" cy="270" r="11" fill="#573a3d" />
            <circle cx="289" cy="270" r="11" fill="#573a3d" />
            <circle cx="214" cy="266" r="4" fill="#fff" />
            <circle cx="292" cy="266" r="4" fill="#fff" />
            <path d="M196 252 Q211 242 225 254" fill="none" stroke="#d8a69a" strokeWidth="3" strokeLinecap="round" />
            <path d="M275 254 Q289 242 304 252" fill="none" stroke="#d8a69a" strokeWidth="3" strokeLinecap="round" />
          </motion.g>

          <motion.path
            d="M178 240 Q206 224 234 244"
            fill="none"
            stroke="#49343a"
            strokeWidth="7"
            strokeLinecap="round"
            animate={{ d: ["M178 240 Q206 224 234 244", "M178 244 Q206 228 234 248", "M178 240 Q206 224 234 244"] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.path
            d="M266 244 Q294 224 322 240"
            fill="none"
            stroke="#49343a"
            strokeWidth="7"
            strokeLinecap="round"
            animate={{ d: ["M266 244 Q294 224 322 240", "M266 248 Q294 228 322 244", "M266 244 Q294 224 322 240"] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
          />
          <path d="M250 278 Q243 300 258 306" fill="none" stroke="#d58d78" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="181" cy="310" rx="20" ry="10" fill="#e98c92" opacity=".34" />
          <ellipse cx="319" cy="310" rx="20" ry="10" fill="#e98c92" opacity=".34" />
          <motion.g
            animate={{ scaleX: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "250px 334px" }}
          >
            <path d="M216 329 Q250 367 284 329 Q278 351 250 354 Q222 351 216 329Z" fill="#fff" />
            <path d="M216 329 Q250 344 284 329 Q276 316 250 316 Q224 316 216 329Z" fill="#c64d70" />
          </motion.g>
        </motion.g>

        <motion.g
          animate={{ rotate: [-3, 4, -3], y: [0, -3, 0] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "365px 515px" }}
        >
          <circle cx="365" cy="515" r="15" fill="#c6c8cd" />
          <circle cx="365" cy="515" r="10" fill="#f8f8fa" />
          <path d="M365 508 L365 516 L371 520" fill="none" stroke="#343747" strokeWidth="2" strokeLinecap="round" />
          <rect x="360" y="528" width="10" height="18" rx="3" fill="#bfc1c7" />
        </motion.g>
      </g>

      <motion.g
        animate={{ y: [0, -12, 0], rotate: [0, 8, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <path d="M92 174 C79 158 60 174 72 190 C84 206 103 202 92 174Z" fill="#fff" />
        <path d="M92 174 C105 158 124 174 112 190 C100 206 81 202 92 174Z" fill="#fff" />
        <circle cx="92" cy="181" r="5" fill="#ff1493" />
      </motion.g>
      <motion.g
        animate={{ y: [0, 10, 0], rotate: [0, -8, 0], scale: [1, 1.12, 1] }}
        transition={{ duration: 4.1, repeat: Infinity, ease: "easeInOut", delay: .4 }}
      >
        <path d="M401 210 C388 194 369 210 381 226 C393 242 412 238 401 210Z" fill="#fff" />
        <path d="M401 210 C414 194 433 210 421 226 C409 242 390 238 401 210Z" fill="#fff" />
        <circle cx="401" cy="217" r="5" fill="#ff1493" />
      </motion.g>
    </motion.svg>
  );
}

export default function Hero() {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const handlePointerMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setPointer({
      x: (event.clientX - rect.left - rect.width / 2) / 35,
      y: (event.clientY - rect.top - rect.height / 2) / 35,
    });
  };

  return (
    <section
      id="home"
      onMouseMove={handlePointerMove}
      onMouseLeave={() => setPointer({ x: 0, y: 0 })}
      className="relative flex min-h-[100svh] items-start overflow-hidden bg-[#fbfbfb] pt-[68px] pb-10 transition-colors duration-300 dark:bg-[#080808] md:items-center md:pb-12 md:pt-24"
    >
      <motion.div
        aria-hidden
        animate={{ x: pointer.x * 1.5, y: pointer.y * 1.5 }}
        className="pointer-events-none absolute -right-36 top-10 h-[520px] w-[520px] rounded-full bg-[#ff1493]/10 blur-[90px]"
      />
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-40" />

      <div className="container relative z-10 mx-auto grid items-center gap-3 px-4 py-2 sm:gap-4 md:grid-cols-[1.08fr_.92fr] md:gap-12 md:px-8 md:py-12 lg:gap-16">
        <div className="order-2 md:order-1">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative mb-3 inline-flex items-center gap-2 rounded-full border border-[#ff1493]/20 bg-white px-3 py-1.5 text-[11px] font-medium text-[#ff1493] shadow-sm md:mb-6 md:px-4 md:py-2 md:text-xs dark:bg-white/[0.06]"
          >
            <Sparkles className="h-4 w-4" />
            Available for opportunities
            <SilverSparkles
              positions={[
                { left: "-2%", top: "18%" },
                { left: "96%", top: "70%" },
                { left: "62%", top: "-18%" },
              ]}
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.12 }}
            className="mb-2 text-[10px] uppercase tracking-[0.28em] text-gray-400 md:mb-3 md:text-sm md:tracking-[0.32em]"
          >
            Data · AI · Computer Vision
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.65 }}
            className="relative max-w-3xl text-[2.35rem] leading-[0.94] tracking-[-0.04em] text-black min-[380px]:text-[2.65rem] sm:text-6xl md:text-[5.2rem] dark:text-white"
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
          >
            Turning data into
            <span className="block text-[#ff1493]">meaningful stories.</span>
            <SilverSparkles
              positions={[
                { left: "18%", top: "8%" },
                { left: "76%", top: "48%" },
                { left: "52%", top: "92%" },
              ]}
            />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.42 }}
            className="mt-4 max-w-xl text-[13px] leading-relaxed text-gray-500 md:mt-7 md:text-base md:text-lg"
          >
            I'm Marshanda Aulia Saroinsong — a Computer Science graduate with a
            foundation in software development, data analytics, artificial
            intelligence, and human-centered digital products.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.52 }}
            className="mt-5 flex flex-col gap-2.5 sm:flex-row md:mt-8 md:gap-3"
          >
            <a href="#projects" className="group relative inline-flex items-center justify-center gap-2 rounded-full bg-[#ff1493] px-5 py-3 text-sm font-medium text-white shadow-[0_12px_35px_rgba(255,20,147,.28)] transition-transform hover:-translate-y-1 md:gap-3 md:px-7 md:py-3.5">
              Explore my work
              <span className="grid h-6 w-6 place-items-center rounded-full bg-white/20 transition-transform group-hover:translate-x-1">→</span>
              <SilverSparkles
                positions={[
                  { left: "12%", top: "18%" },
                  { left: "94%", top: "62%" },
                ]}
              />
            </a>
            <a href="#contact" className="relative inline-flex items-center justify-center rounded-full border border-black/15 bg-white px-5 py-3 text-sm font-medium text-black transition-all hover:border-black hover:bg-black hover:text-white dark:border-white/15 dark:bg-white/[0.06] dark:text-white dark:hover:border-white dark:hover:bg-white dark:hover:text-black md:px-7 md:py-3.5">
              Let's connect
              <SilverSparkles
                positions={[
                  { left: "8%", top: "72%" },
                  { left: "88%", top: "16%" },
                ]}
              />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.68 }}
            className="mt-5 flex items-center gap-2.5 md:mt-9 md:gap-3"
          >
            <span className="text-xs uppercase tracking-[0.2em] text-gray-400">Find me</span>
            {socials.map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3, scale: 1.05 }}
                className="grid h-9 w-9 place-items-center rounded-full border border-black/10 bg-white text-gray-500 shadow-sm hover:border-[#ff1493] hover:text-[#ff1493] dark:border-white/10 dark:bg-white/[0.06] dark:text-gray-300"
                aria-label={label}
              >
                <Icon className="h-4 w-4" />
              </motion.a>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: 3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 0.25, duration: 0.75 }}
          className="order-1 mx-auto flex h-[250px] w-[210px] items-center justify-center min-[380px]:h-[290px] min-[380px]:w-[230px] md:order-2 md:h-[500px] md:w-[380px]"
        >
          <motion.div
            animate={{ x: pointer.x, y: pointer.y }}
            transition={{ type: "spring", stiffness: 90, damping: 18 }}
            className="relative h-[82%] w-[82%]"
          >
            <div className="absolute -inset-5 rotate-6 rounded-[52px] bg-[#ff1493]">
              <SilverSparkles
                positions={[
                  { left: "3%", top: "18%" },
                  { left: "91%", top: "30%" },
                  { left: "78%", top: "94%" },
                ]}
              />
            </div>
            <div className="absolute -inset-9 -z-10 rotate-[-8deg] rounded-[58px] border border-[#ff1493]/25" />
            <div className="hero-cute-frame absolute inset-0 overflow-hidden rounded-[44px] border-[7px] border-white bg-[linear-gradient(145deg,#fff2f7_0%,#ffe2ed_48%,#fff8fb_100%)] shadow-[0_30px_80px_rgba(255,20,147,.18)]">
              <div className="absolute inset-0 opacity-55" style={{ backgroundImage: "radial-gradient(circle, rgba(255,20,147,.22) 1.2px, transparent 1.4px)", backgroundSize: "22px 22px" }} />
              <motion.div
                className="absolute left-1/2 top-[52%] h-[112%] w-[112%] -translate-x-1/2 -translate-y-1/2"
                animate={{ y: [0, -7, 0], rotate: [-0.5, 0.6, -0.5] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
              >
                <img
                  src={CHIBI_AVATAR}
                  alt="Ilustrasi Marshanda Aulia"
                  className="h-full w-full object-contain object-bottom drop-shadow-[0_18px_18px_rgba(70,28,48,.16)]"
                />
              </motion.div>
              <div className="hero-avatar-shine absolute inset-0 pointer-events-none" />
              <motion.div
                className="absolute right-[14%] top-[18%] text-2xl text-[#ff1493]"
                animate={{ y: [0, -8, 0], scale: [1, 1.12, 1], rotate: [-8, 8, -8] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              >
                ♡
              </motion.div>
              <motion.div
                className="absolute left-[16%] top-[27%] h-3 w-3 rotate-45 rounded-[2px] bg-white shadow-[0_0_12px_rgba(255,255,255,.9)]"
                animate={{ opacity: [0.35, 1, 0.35], scale: [0.7, 1.15, 0.7] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 3.5 }}
              className="absolute -left-3 bottom-12 z-10 rounded-xl border border-white/70 bg-white/90 px-2.5 py-2 shadow-xl backdrop-blur md:-left-12 md:bottom-auto md:top-16 md:rounded-2xl md:px-4 md:py-3"
            >
              <p className="text-[10px] font-semibold text-black md:text-sm">Data Analytics</p>
            </motion.div>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 4.2 }}
              className="absolute -right-3 bottom-1 z-10 rounded-xl bg-black px-2.5 py-2 text-white shadow-xl md:-right-14 md:bottom-20 md:rounded-2xl md:px-4 md:py-3"
            >
              <p className="text-[10px] font-semibold md:text-sm">AI & Vision</p>
            </motion.div>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-[10px] font-medium shadow-lg md:-bottom-3 md:px-5 md:py-2 md:text-xs">
              Marshanda Aulia Saroinsong
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        animate={{ y: [0, 7, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-gray-400 md:flex"
      >
        <span className="text-[9px] uppercase tracking-[0.25em]">Scroll</span>
        <ArrowDown className="h-4 w-4" />
      </motion.a>
    </section>
  );
}
