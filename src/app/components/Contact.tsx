import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Linkedin, Github, Instagram, Send, MapPin, Phone, Loader2 } from "lucide-react";
import { useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { toast } from "sonner";

const socials = [
  { icon: <Github className="w-5 h-5" />, label: "GitHub", href: "https://github.com/mrshandaulia", color: "hover:bg-black hover:text-white hover:border-black" },
  { icon: <Linkedin className="w-5 h-5" />, label: "LinkedIn", href: "https://www.linkedin.com/in/marshandaulia", color: "hover:bg-[#0077b5] hover:text-white hover:border-[#0077b5]" },
  { icon: <Instagram className="w-5 h-5" />, label: "Instagram", href: "https://instagram.com/mrshndaulia", color: "hover:bg-[#E1306C] hover:text-white hover:border-[#E1306C]" },
  { icon: <Mail className="w-5 h-5" />, label: "Email", href: "mailto:mrshndauliasr@gmail.com", color: "hover:bg-[#ff1493] hover:text-white hover:border-[#ff1493]" },
];

const contactInfo = [
  { icon: <Phone className="w-4 h-4" />, label: "Phone", value: "0895414990304" },
  { icon: <Mail className="w-4 h-4" />, label: "Email", value: "mrshndauliasr@gmail.com" },
  { icon: <MapPin className="w-4 h-4" />, label: "Location", value: "Manado, North Sulawesi, Indonesia" },
];

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const sendMessage = useMutation(api.messages.sendMessage);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!name.trim()) newErrors.name = "Oops! I need your name ✨";
    if (!email.trim()) newErrors.email = "Please share your email 📧";
    else if (!/^\S+@\S+\.\S+$/.test(email)) newErrors.email = "Invalid email format 🌸";
    if (!subject.trim()) newErrors.subject = "What should we talk about? 💭";
    if (!message.trim()) newErrors.message = "Don't forget your message! 💌";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) {
      toast.error("Please check the fields above 🌸");
      return;
    }

    setIsSubmitting(true);
    try {
      await sendMessage({ name, email, subject, message });
      toast.success("Your message has been sent, thank you 🤍");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setErrors({});
    } catch (error) {
      console.error(error);
      toast.error("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-gradient-to-br from-[#ff1493] via-[#e0107f] to-[#c00b6b] text-white relative overflow-hidden"
    >
      {/* Background blobs */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "rgba(255,255,255,0.05)", filter: "blur(60px)" }}
      />
      <div
        className="absolute bottom-0 left-0 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: "rgba(0,0,0,0.1)", filter: "blur(60px)" }}
      />
      {/* Grid decoration */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block text-white/60 text-sm tracking-widest uppercase mb-3">
            Don't be shy
          </span>
          <h2
            className="text-4xl md:text-5xl text-white"
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
          >
            Let's <span className="text-black">Connect</span>
          </h2>
          <p className="text-white/70 mt-3 max-w-xl mx-auto">
            For project inquiries, collaborations, or professional conversations,
            feel free to get in touch.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {/* LEFT — Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between"
          >
            <div>
              <h3
                className="text-3xl mb-4 text-white"
                style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600 }}
              >
                Ready to bring your<br />
                <span className="text-black">ideas to life?</span>
              </h3>
              <p className="text-white/70 mb-8 leading-relaxed">
                Whether it's a brand new project, a freelance opportunity, or just
                a friendly hello — I'd love to hear from you.
              </p>

              {/* Contact details */}
              <div className="space-y-4 mb-10">
                {contactInfo.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-white/50 text-xs">{item.label}</p>
                      <p className="text-white text-sm break-words">{item.value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Social links */}
            <div>
              <p className="text-white/50 text-sm mb-4">Find me on</p>
              <div className="flex gap-3">
                {socials.map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-12 h-12 rounded-full border border-white/20 bg-white/10 flex items-center justify-center transition-all ${social.color}`}
                    aria-label={social.label}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* RIGHT — Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white rounded-3xl p-5 sm:p-8 shadow-2xl dark:bg-[#151515]">
              <h4
                className="text-black text-xl mb-6 dark:text-white"
                style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600 }}
              >
                Send a message 💌
              </h4>
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-1.5 text-xs text-gray-500 uppercase tracking-wide">
                      Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors({ ...errors, name: "" });
                      }}
                      placeholder="Your name"
                      className={`w-full px-4 py-3 bg-gray-50 border ${errors.name ? 'border-[#ff1493]' : 'border-gray-200'} rounded-xl focus:border-[#ff1493] focus:outline-none transition-colors text-black placeholder-gray-300 text-sm dark:border-white/10 dark:bg-white/[0.06] dark:text-white`}
                    />
                    {errors.name && (
                      <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="text-[10px] text-[#ff1493] mt-1 font-medium ml-1">
                        {errors.name}
                      </motion.p>
                    )}
                  </div>
                  <div>
                    <label className="block mb-1.5 text-xs text-gray-500 uppercase tracking-wide">
                      Email
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors({ ...errors, email: "" });
                      }}
                      placeholder="your@email.com"
                      className={`w-full px-4 py-3 bg-gray-50 border ${errors.email ? 'border-[#ff1493]' : 'border-gray-200'} rounded-xl focus:border-[#ff1493] focus:outline-none transition-colors text-black placeholder-gray-300 text-sm dark:border-white/10 dark:bg-white/[0.06] dark:text-white`}
                    />
                    {errors.email && (
                      <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="text-[10px] text-[#ff1493] mt-1 font-medium ml-1">
                        {errors.email}
                      </motion.p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block mb-1.5 text-xs text-gray-500 uppercase tracking-wide">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => {
                      setSubject(e.target.value);
                      if (errors.subject) setErrors({ ...errors, subject: "" });
                    }}
                    placeholder="What's this about?"
                    className={`w-full px-4 py-3 bg-gray-50 border ${errors.subject ? 'border-[#ff1493]' : 'border-gray-200'} rounded-xl focus:border-[#ff1493] focus:outline-none transition-colors text-black placeholder-gray-300 text-sm dark:border-white/10 dark:bg-white/[0.06] dark:text-white`}
                  />
                  {errors.subject && (
                    <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="text-[10px] text-[#ff1493] mt-1 font-medium ml-1">
                      {errors.subject}
                    </motion.p>
                  )}
                </div>

                <div>
                  <label className="block mb-1.5 text-xs text-gray-500 uppercase tracking-wide">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors({ ...errors, message: "" });
                    }}
                    placeholder="Tell me about your project..."
                    className={`w-full px-4 py-3 bg-gray-50 border ${errors.message ? 'border-[#ff1493]' : 'border-gray-200'} rounded-xl focus:border-[#ff1493] focus:outline-none transition-colors text-black placeholder-gray-300 resize-none text-sm dark:border-white/10 dark:bg-white/[0.06] dark:text-white`}
                  />
                  {errors.message && (
                    <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="text-[10px] text-[#ff1493] mt-1 font-medium ml-1">
                      {errors.message}
                    </motion.p>
                  )}
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isSubmitting}
                  type="submit"
                  className="w-full py-3.5 bg-[#ff1493] text-white rounded-xl flex items-center justify-center gap-2 hover:bg-[#e01183] transition-colors shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ boxShadow: "0 8px 24px rgba(255,20,147,0.35)" }}
                >
                  {isSubmitting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  {isSubmitting ? "Sending..." : "Send Message"}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-white/40 mt-16 text-sm"
        >
          © 2026 Marshandaulia — Designed &amp; built with ❤️ and lots of coffee.
        </motion.p>
      </div>
    </section>
  );
}
