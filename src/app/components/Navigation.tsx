import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Moon, Sun, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof document !== "undefined") {
      return document.documentElement.classList.contains("dark") ? "dark" : "light";
    }
    return "light";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 32);
      const marker = Math.min(window.innerHeight * 0.28, 220);

      let current = "home";
      for (const link of navLinks) {
        const id = link.href.slice(1);
        const section = document.getElementById(id);
        if (!section) continue;

        const rect = section.getBoundingClientRect();
        if (rect.top <= marker) {
          current = id;
        }
      }

      setActive(current);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    document.addEventListener("scroll", handleScroll, true);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      document.removeEventListener("scroll", handleScroll, true);
    };
  }, []);

  return (
    <motion.header
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-5"
    >
      <button
        type="button"
        onClick={toggleTheme}
        className="absolute right-5 top-[40px] hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-black/10 bg-white/90 text-gray-700 shadow-[0_8px_30px_rgba(0,0,0,.10)] backdrop-blur-xl transition-colors hover:border-[#ff1493] hover:text-[#ff1493] dark:border-white/10 dark:bg-black/80 dark:text-gray-200 md:grid"
        aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        title={theme === "dark" ? "Light mode" : "Dark mode"}
      >
        {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </button>

      <div
        className={`relative ml-auto flex h-14 w-full items-center px-2.5 transition-all duration-300 sm:ml-0 sm:w-fit sm:rounded-full sm:border sm:px-3 ${
          scrolled
            ? "border-transparent bg-transparent dark:border-transparent sm:border-black/10 sm:bg-white/90 sm:shadow-[0_12px_45px_rgba(0,0,0,.12)] sm:backdrop-blur-xl dark:sm:border-white/10 dark:sm:bg-black/80 dark:sm:shadow-[0_12px_45px_rgba(0,0,0,.35)]"
            : "border-transparent bg-transparent dark:border-transparent sm:border-white/70 sm:bg-white/75 sm:shadow-[0_8px_35px_rgba(0,0,0,.08)] sm:backdrop-blur-xl dark:sm:border-white/10 dark:sm:bg-black/70 dark:sm:shadow-[0_8px_35px_rgba(0,0,0,.28)]"
        }`}
      >
        <nav className="mx-auto hidden items-center gap-0.5 pl-2 pr-1 md:flex">
          {navLinks.map((link) => {
            const id = link.href.slice(1);
            return (
              <a
                key={link.label}
                href={link.href}
                className={`relative rounded-full px-3 py-2 text-xs font-medium transition-colors lg:px-4 ${
                  active === id ? "text-[#ff1493]" : "text-gray-500 hover:text-black dark:text-gray-300 dark:hover:text-white"
                }`}
              >
                {active === id && (
                  <motion.span
                    layoutId="active-nav"
                    className="absolute inset-0 -z-10 rounded-full bg-[#ff1493]/10"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={toggleTheme}
          className="absolute right-12 grid h-9 w-9 place-items-center rounded-full border border-black/10 text-gray-700 transition-colors hover:border-[#ff1493] hover:text-[#ff1493] dark:border-white/10 dark:text-gray-200 md:hidden"
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          title={theme === "dark" ? "Light mode" : "Dark mode"}
        >
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="absolute right-2.5 grid h-9 w-9 place-items-center rounded-full border border-black/10 text-black dark:border-white/10 dark:text-white md:hidden"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            className="absolute left-3 right-3 top-[68px] overflow-hidden rounded-[24px] border border-black/10 bg-white/95 p-2 shadow-[0_24px_70px_rgba(0,0,0,.18)] backdrop-blur-xl dark:border-white/10 dark:bg-[#111]/95 dark:shadow-[0_24px_70px_rgba(0,0,0,.45)] md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm ${
                  active === link.href.slice(1)
                    ? "bg-[#ff1493]/10 text-[#ff1493]"
                    : "text-gray-700"
                }`}
              >
                {link.label}
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
