import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Building2, Calendar, ChevronLeft, ChevronRight, ImageIcon, Users, X } from "lucide-react";

type Album = {
  title: string;
  photos: string[];
  cover?: string;
};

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
      "Managed the event budget, transaction records, and financial reports, and initiated fundraising ideas to meet the operational needs of the social service program.",
    highlights: ["Budget management", "Financial reporting", "Fundraising"],
  },
  {
    role: "Assistant Project Manager",
    organization: "Universitas Klabat × FxMedia Singapore Collaboration",
    period: "Feb 2024",
    description:
      "Coordinated around 30 members from multiple divisions, organized task assignments, monitored work progress, and addressed team challenges.",
    highlights: ["~30 members coordinated", "Cross-functional teams", "Progress monitoring"],
  },
  {
    role: "Event Coordinator",
    organization: "91st Graduation Ceremony of Universitas Klabat",
    period: "Jan 2024",
    description:
      "Coordinated the graduation ceremony for around 700 graduates and their families, lecturers, and university staff by organizing the event schedule and ensuring smooth execution.",
    highlights: ["~700 attendees", "Schedule coordination", "Event execution"],
  },
];

const albums: Record<string, Album> = {
  "Event Division Coordinator": {
    title: "BEM Event Documentation",
    cover: `${import.meta.env.BASE_URL}bem-1.jpeg`,
    photos: [
      `${import.meta.env.BASE_URL}bem-1.jpeg`,
      `${import.meta.env.BASE_URL}bem-2.JPG`,
    ],
  },
  Treasurer: {
    title: "Social Service Committee",
    cover: `${import.meta.env.BASE_URL}baksos-1.JPG`,
    photos: [
      `${import.meta.env.BASE_URL}baksos-1.JPG`,
      `${import.meta.env.BASE_URL}baksos-2.JPG`,
      `${import.meta.env.BASE_URL}baksos-3.JPG`,
      `${import.meta.env.BASE_URL}baksos-4.JPG`,
    ],
  },
  "Assistant Project Manager": {
    title: "FxMedia Collaboration",
    cover: `${import.meta.env.BASE_URL}fxmedia.jpeg`,
    photos: [
      `${import.meta.env.BASE_URL}fxmedia.jpeg`,
    ],
  },
  "Event Coordinator": {
    title: "91st Graduation Ceremony",
    cover: `${import.meta.env.BASE_URL}panitia-gradu-1.jpeg`,
    photos: [
      `${import.meta.env.BASE_URL}panitia-gradu-1.jpeg`,
    ],
  },
};

function AlbumTrigger({
  title,
  photos,
  cover,
  featured = false,
  onOpen,
}: Album & { featured?: boolean; onOpen: () => void }) {
  const count = photos.length;

  return (
    <button
      type="button"
      onClick={onOpen}
      className={
        featured
          ? "group mt-6 flex w-full items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.055] p-3 text-left backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#ff8ac5]/50 hover:bg-white/[0.08]"
          : "group mt-auto flex w-full items-center gap-3 rounded-xl border border-white/10 bg-white/[0.035] p-2.5 text-left transition-all duration-300 hover:border-[#ff8ac5]/50 hover:bg-[#ff1493]/[0.08]"
      }
    >
      {cover ? (
        <span className={featured ? "relative h-14 w-16 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-black/30" : "relative h-11 w-12 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-black/30"}>
          <img src={cover} alt={`${title} cover`} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
          <span className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
        </span>
      ) : (
        <span className={featured ? "grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-[#ff1493]/15 text-[#ff8ac5]" : "grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-white/[0.06] text-[#ff8ac5]"}>
          {count ? <ImageIcon className="h-5 w-5" /> : <span className="text-lg">＋</span>}
        </span>
      )}
      <span className="min-w-0">
        <span className="block truncate text-xs font-medium text-white">{title}</span>
        <span className="mt-1 block text-[10px] text-gray-500">
          {count ? `${count} photo${count > 1 ? "s" : ""} · Open album` : "Add photos · Open album"}
        </span>
      </span>
      <ChevronRight className="ml-auto h-4 w-4 shrink-0 text-gray-500 transition-transform group-hover:translate-x-1" />
    </button>
  );
}

export default function Experience() {
  const [selectedAlbum, setSelectedAlbum] = useState<Album | null>(null);
  const [photoIndex, setPhotoIndex] = useState(0);

  useEffect(() => {
    if (!selectedAlbum) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedAlbum(null);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [selectedAlbum]);

  const openAlbum = (album: Album) => {
    setPhotoIndex(0);
    setSelectedAlbum(album);
  };

  const movePhoto = (direction: number) => {
    if (!selectedAlbum?.photos.length) return;
    setPhotoIndex((current) => (current + direction + selectedAlbum.photos.length) % selectedAlbum.photos.length);
  };

  return (
    <section id="experience" className="relative overflow-hidden bg-[#080808] py-20 text-white transition-colors duration-300 sm:py-28">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 45% 55% at 100% 15%, rgba(255,20,147,0.12) 0%, transparent 65%), radial-gradient(ellipse 45% 55% at 0% 85%, rgba(255,179,217,0.05) 0%, transparent 65%)",
        }}
      />
      <div className="container relative mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center sm:mb-16"
        >
          <span className="mb-3 inline-block text-sm uppercase tracking-widest text-[#ff1493]">
            Leadership · teamwork · impact
          </span>
          <h2
            className="text-4xl md:text-5xl"
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
          >
            Organizational <span className="text-[#ff1493]">Experience</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-gray-400">
            A record of bringing people together, supporting meaningful events,
            and moving collaborative projects forward.
          </p>
        </motion.div>

        <div className="mx-auto max-w-7xl">
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.35 }}
            className="group relative mb-6 overflow-hidden rounded-[28px] border border-[#ff1493]/25 bg-gradient-to-br from-white/[0.11] via-white/[0.055] to-[#ff1493]/[0.04] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.32)] backdrop-blur-sm sm:p-7 md:p-9"
          >
            <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#ff1493]/12 blur-3xl transition-transform duration-700 group-hover:scale-125" />
            <div className="absolute bottom-8 left-0 top-8 w-1 rounded-r-full bg-gradient-to-b from-[#ff1493] via-[#ff8ac5] to-[#ffb3d9]" />
            <div className="absolute right-6 top-5 text-8xl font-bold leading-none text-white/[0.025]" style={{ fontFamily: "'Playfair Display', serif" }}>
              01
            </div>
            <div className="relative grid items-center gap-8 md:grid-cols-[1fr_260px]">
              <div>
                <div className="mb-5 flex flex-wrap items-center gap-3">
                  <span className="rounded-full border border-[#ff1493]/20 bg-[#ff1493]/15 px-3 py-1.5 text-[11px] uppercase tracking-wider text-[#ffb3d9]">
                    Featured leadership
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.07] bg-black/20 px-3 py-1.5 text-xs text-gray-400">
                    <Calendar className="h-3.5 w-3.5" />
                    {featuredExperience.period}
                  </span>
                </div>
                <h3
                  className="mb-2 text-2xl md:text-3xl"
                  style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600 }}
                >
                  {featuredExperience.role}
                </h3>
                <p className="mb-4 inline-flex items-center gap-2 text-sm text-[#ff8ac5]">
                  <Building2 className="h-4 w-4" />
                  {featuredExperience.organization}
                </p>
                <p className="max-w-2xl text-sm leading-relaxed text-gray-300">
                  {featuredExperience.description}
                </p>
                <AlbumTrigger
                  {...albums["Event Division Coordinator"]}
                  featured
                  onOpen={() => openAlbum(albums["Event Division Coordinator"])}
                />
              </div>

              <div className="grid grid-cols-2 gap-3 md:grid-cols-1">
                {featuredExperience.metrics.map((metric) => (
                  <div key={metric.label} className="rounded-2xl border border-white/10 bg-black/35 px-4 py-4 transition-colors duration-300 group-hover:border-[#ff1493]/25">
                    <div className="mb-1 flex items-center gap-2 text-[#ff8ac5]">
                      <Users className="h-4 w-4" />
                      <span className="text-2xl font-semibold">{metric.value}</span>
                    </div>
                    <p className="text-xs text-gray-400">{metric.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.article>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {experiences.map((item, index) => (
              <motion.article
                key={item.role}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -8 }}
                className="group relative flex min-h-[350px] flex-col overflow-hidden rounded-[24px] border border-white/[0.09] bg-gradient-to-br from-white/[0.06] to-white/[0.025] p-5 shadow-[0_16px_50px_rgba(0,0,0,0.18)] transition-colors duration-300 hover:border-[#ff1493]/40 hover:bg-white/[0.07] sm:p-6"
              >
                <div className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#ff1493] via-[#ff8ac5] to-[#ffb3d9] transition-transform duration-500 group-hover:scale-x-100" />
                <div className="absolute -right-5 -top-8 text-[88px] font-bold leading-none text-white/[0.025]" style={{ fontFamily: "'Playfair Display', serif" }}>
                  0{index + 2}
                </div>
                <div className="relative mb-5 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-black/20 px-3 py-1.5 text-[11px] text-gray-400">
                    <Calendar className="h-3.5 w-3.5 text-[#ff8ac5]" />
                    {item.period}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#ff1493] shadow-[0_0_16px_rgba(255,20,147,.85)]" />
                </div>
                <h3
                  className="relative mb-3 text-xl font-semibold leading-tight text-white"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {item.role}
                </h3>
                <p className="relative mb-4 flex items-start gap-2 text-sm leading-relaxed text-[#ff9dcc]">
                  <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#ff1493]" />
                  {item.organization}
                </p>
                <p className="relative mb-5 text-sm leading-relaxed text-gray-400">{item.description}</p>
                <div className="relative mb-5 flex flex-wrap gap-2">
                  {item.highlights.map((highlight) => (
                    <span key={highlight} className="rounded-full border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 text-[10px] text-gray-300 transition-colors group-hover:border-[#ff1493]/20">
                      {highlight}
                    </span>
                  ))}
                </div>
                <AlbumTrigger
                  {...albums[item.role]}
                  onOpen={() => openAlbum(albums[item.role])}
                />
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedAlbum && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] grid place-items-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
            onClick={() => setSelectedAlbum(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.96 }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-[#111] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-5">
                <div>
                  <p className="text-sm font-medium">{selectedAlbum.title}</p>
                  <p className="text-[10px] text-gray-500">
                    {selectedAlbum.photos.length ? `${photoIndex + 1} / ${selectedAlbum.photos.length}` : "No photos added yet"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedAlbum(null)}
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-gray-300 hover:text-white"
                  aria-label="Close album"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {selectedAlbum.photos.length ? (
                <div className="relative bg-black">
                  <img
                    src={selectedAlbum.photos[photoIndex]}
                    alt={`${selectedAlbum.title} ${photoIndex + 1}`}
                    className="max-h-[68vh] w-full object-contain"
                  />
                  {selectedAlbum.photos.length > 1 && (
                    <>
                      <button type="button" onClick={() => movePhoto(-1)} className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/65 text-white" aria-label="Previous photo">
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button type="button" onClick={() => movePhoto(1)} className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/65 text-white" aria-label="Next photo">
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </>
                  )}
                </div>
              ) : (
                <div className="grid min-h-[330px] place-items-center px-6 text-center">
                  <div>
                    <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-2xl border border-dashed border-[#ff8ac5]/40 bg-[#ff1493]/10 text-[#ff8ac5]">
                      <ImageIcon className="h-7 w-7" />
                    </div>
                    <p className="text-sm text-gray-300">Album photo space is ready.</p>
                    <p className="mt-1 text-xs text-gray-500">Add organization photos to this album in Experience.tsx.</p>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
