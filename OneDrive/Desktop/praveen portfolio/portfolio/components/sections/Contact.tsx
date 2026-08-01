"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Mail, Phone, MapPin, Github, Linkedin,
  Send, Download, CheckCircle2, AlertCircle, Zap, Code2
} from "lucide-react";
import { personalInfo } from "@/lib/data";

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSubmitting(true);
    // Mailto fallback since no backend
    const subject = encodeURIComponent(form.subject || `Portfolio Contact from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    setTimeout(() => {
      setStatus("success");
      setSubmitting(false);
      setForm({ name: "", email: "", subject: "", message: "" });
    }, 800);
  };

  const contactCards = [
    {
      icon: Mail,
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      color: "text-neon-blue border-neon-blue/20 bg-neon-blue/5",
    },
    {
      icon: Phone,
      label: "Phone",
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone}`,
      color: "text-neon-purple border-neon-purple/20 bg-neon-purple/5",
    },
    {
      icon: MapPin,
      label: "Location",
      value: personalInfo.location,
      href: "https://maps.google.com/?q=Bidar,Karnataka,India",
      color: "text-neon-pink border-neon-pink/20 bg-neon-pink/5",
    },
  ];

  const socialLinks = [
    { icon: Github, href: personalInfo.github, label: "GitHub" },
    { icon: Linkedin, href: personalInfo.linkedin, label: "LinkedIn" },
    { icon: Mail, href: `mailto:${personalInfo.email}`, label: "Email" },
  ];

  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      <div className="blob w-96 h-96 bg-neon-purple top-0 right-0 opacity-5" />
      <div className="blob w-64 h-64 bg-neon-blue bottom-0 left-0 opacity-5" style={{ animationDelay: "3s" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-tag">
            <Zap className="w-3 h-3" /> Get In Touch
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mt-4 mb-4">
            Let&apos;s <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            I&apos;m actively looking for software engineering opportunities. Whether you have
            a role, a project, or just want to connect — my inbox is always open!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left — Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Contact Cards */}
            {contactCards.map(({ icon: Icon, label, value, href, color }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-4 p-5 rounded-2xl glass border ${color} hover-card group transition-all duration-300 block`}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center glass">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">{label}</p>
                  <p className="text-white text-sm font-medium mt-0.5">{value}</p>
                </div>
              </a>
            ))}

            {/* Social Links */}
            <div className="glass gradient-border rounded-2xl p-6">
              <h3 className="font-display text-base font-semibold text-white mb-4">Find Me Online</h3>
              <div className="flex gap-3">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex-1 py-3 rounded-xl glass border border-white/10 flex items-center justify-center gap-2 text-slate-400 hover:text-neon-blue hover:border-neon-blue/30 transition-all text-sm"
                  >
                    <Icon className="w-4 h-4" />
                    <span className="hidden sm:block">{label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Resume Download */}
            <a
              href="/resume.pdf"
              download
              className="flex items-center justify-center gap-3 py-4 rounded-2xl bg-gradient-to-r from-neon-blue to-neon-purple text-white font-semibold shadow-neon-strong hover:shadow-neon-blue hover:scale-[1.02] transition-all duration-300 text-base"
            >
              <Download className="w-5 h-5" />
              Download My Resume
            </a>

            {/* Map */}
            <div className="glass gradient-border rounded-2xl overflow-hidden h-48">
              <iframe
                title="Bidar Karnataka Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60808.1!2d77.5055!3d17.9104!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc97e61b27ac991%3A0x78d5c1cbf15cd37a!2sBidar%2C+Karnataka!5e0!3m2!1sen!2sin!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* Right — Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="glass gradient-border rounded-2xl p-8">
              <h3 className="font-display text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Send className="w-5 h-5 text-neon-blue" /> Send a Message
              </h3>

              {status === "success" ? (
                <div className="flex flex-col items-center justify-center py-16 gap-4 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", bounce: 0.5 }}
                    className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center"
                  >
                    <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                  </motion.div>
                  <h4 className="font-display text-xl font-bold text-white">Message Sent!</h4>
                  <p className="text-slate-400 text-sm">Thanks for reaching out. I&apos;ll get back to you soon!</p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="px-6 py-2.5 rounded-xl glass border border-white/10 text-slate-300 hover:text-white text-sm transition-colors mt-2"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-xs text-slate-400 font-semibold mb-2 uppercase tracking-wider">
                        Name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your Name"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-neon-blue/50 focus:shadow-neon-blue transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-xs text-slate-400 font-semibold mb-2 uppercase tracking-wider">
                        Email *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-neon-blue/50 focus:shadow-neon-blue transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-xs text-slate-400 font-semibold mb-2 uppercase tracking-wider">
                      Subject
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Job Opportunity / Collaboration / Hello!"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-neon-blue/50 focus:shadow-neon-blue transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs text-slate-400 font-semibold mb-2 uppercase tracking-wider">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell me about the opportunity, project, or just say hi..."
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-neon-blue/50 focus:shadow-neon-blue transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-white font-semibold flex items-center justify-center gap-2 hover:shadow-neon-strong hover:scale-[1.01] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed text-base"
                  >
                    {submitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" /> Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
