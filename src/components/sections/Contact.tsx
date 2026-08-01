'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, GithubIcon, Linkedin, Send, Download, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { personalInfo } from '@/lib/data';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeading from '@/components/ui/SectionHeading';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      const res = await fetch('https://formspree.io/f/xpwzgkqb', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setSent(true);
        toast.success("Message sent! I'll get back to you soon.");
        setForm({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setSent(false), 4000);
      } else {
        toast.error('Failed to send. Please email me directly.');
      }
    } catch {
      toast.error('Failed to send. Please email me directly.');
    } finally {
      setSending(false);
    }
  };

  const contactInfo = [
    { icon: Mail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: Phone, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
    { icon: MapPin, label: 'Location', value: personalInfo.location, href: '#' },
  ];

  const socials = [
    { icon: GithubIcon, label: 'GitHub', href: personalInfo.github, color: 'hover:text-white hover:border-white/30' },
    { icon: Linkedin, label: 'LinkedIn', href: personalInfo.linkedin, color: 'hover:text-blue-400 hover:border-blue-400/30' },
    { icon: Mail, label: 'Email', href: `mailto:${personalInfo.email}`, color: 'hover:text-neon-blue hover:border-neon-blue/30' },
  ];

  const inputClass = "w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-slate-200 text-sm placeholder-slate-600 focus:outline-none focus:border-neon-blue/60 focus:bg-white/8 focus:shadow-[0_0_0_3px_rgba(0,212,255,0.1)] transition-all duration-300";

  return (
    <SectionWrapper id="contact">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHeading
          title="Get In Touch"
          subtitle="Have an opportunity or just want to say hi? My inbox is always open."
          accent="Touch"
        />

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="glass-strong rounded-2xl p-8 gradient-border">
              <h3 className="text-xl font-bold text-white mb-3">Let&apos;s Connect</h3>
              <p className="text-slate-400 leading-relaxed mb-8 text-sm">
                I&apos;m actively seeking internship and full-time opportunities in software engineering, AI/ML, and data analytics.
                Whether you have a role in mind or just want to connect, feel free to reach out!
              </p>

              <div className="space-y-3 mb-8">
                {contactInfo.map(({ icon: Icon, label, value, href }) => (
                  <motion.a
                    key={label}
                    href={href}
                    whileHover={{ x: 4 }}
                    className="flex items-center gap-4 group p-3 rounded-xl hover:bg-white/5 transition-all"
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                  >
                    <div className="w-10 h-10 rounded-xl glass flex items-center justify-center text-neon-blue group-hover:glow-blue transition-all border border-white/5">
                      <Icon size={17} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">{label}</p>
                      <p className="text-sm text-slate-300 group-hover:text-neon-blue transition-colors">{value}</p>
                    </div>
                  </motion.a>
                ))}
              </div>

              <div className="flex items-center gap-3 mb-6">
                {socials.map(({ icon: Icon, label, href, color }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    whileHover={{ scale: 1.15, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-10 h-10 rounded-xl glass flex items-center justify-center text-slate-400 ${color} transition-all duration-300 border border-white/5`}
                  >
                    <Icon size={17} />
                  </motion.a>
                ))}
              </div>

              <motion.a
                href="https://drive.google.com/uc?export=download&id=1CEixg-iZxP55ucass9GNftBz-7v8y_rA"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-white font-semibold hover:opacity-90 transition-opacity text-sm"
              >
                <Download size={15} />
                Download Resume
              </motion.a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <form onSubmit={handleSubmit} className="glass-strong rounded-2xl p-8 gradient-border space-y-4 relative overflow-hidden">
              <h3 className="text-xl font-bold text-white mb-2">Send a Message</h3>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { name: 'name', label: 'Your Name', type: 'text', placeholder: 'John Doe' },
                  { name: 'email', label: 'Email Address', type: 'email', placeholder: 'john@example.com' },
                ].map((field) => (
                  <div key={field.name}>
                    <label className="block text-xs text-slate-400 mb-1.5 font-medium">{field.label}</label>
                    <input
                      type={field.type}
                      placeholder={field.placeholder}
                      value={form[field.name as keyof typeof form]}
                      onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}
                      required
                      className={inputClass}
                    />
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1.5 font-medium">Subject</label>
                <input
                  type="text"
                  placeholder="Internship Opportunity / Collaboration"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1.5 font-medium">Message</label>
                <textarea
                  rows={5}
                  placeholder="Tell me about the opportunity or what you'd like to discuss..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                  className={`${inputClass} resize-none`}
                />
              </div>

              <motion.button
                type="submit"
                disabled={sending || sent}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-white font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-all disabled:opacity-70 relative overflow-hidden"
              >
                <AnimatePresence mode="wait">
                  {sent ? (
                    <motion.span key="sent" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex items-center gap-2">
                      <CheckCircle2 size={16} /> Message Sent!
                    </motion.span>
                  ) : sending ? (
                    <motion.span key="sending" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </motion.span>
                  ) : (
                    <motion.span key="idle" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex items-center gap-2">
                      <Send size={15} /> Send Message
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
