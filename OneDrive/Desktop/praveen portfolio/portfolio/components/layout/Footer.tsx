"use client";

import { Github, Linkedin, Mail, Code2, Heart } from "lucide-react";
import { personalInfo } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-white/5 py-10 mt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center text-white font-bold text-xs">
              PH
            </div>
            <span className="text-slate-400 text-sm">
              Praveen Humnabade<span className="text-neon-blue">.</span>
            </span>
          </div>

          {/* Made with */}
          <p className="text-slate-500 text-xs flex items-center gap-1.5">
            Made with <Heart className="w-3 h-3 text-neon-pink fill-neon-pink" /> using Next.js & Framer Motion
          </p>

          {/* Socials */}
          <div className="flex items-center gap-3">
            {[
              { href: personalInfo.github, icon: Github, label: "GitHub" },
              { href: personalInfo.linkedin, icon: Linkedin, label: "LinkedIn" },
              { href: `mailto:${personalInfo.email}`, icon: Mail, label: "Email" },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-8 h-8 rounded-lg glass border border-white/5 flex items-center justify-center text-slate-500 hover:text-neon-blue hover:border-neon-blue/30 transition-all"
              >
                <Icon className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>

        <p className="text-center text-slate-600 text-xs mt-6">
          © {year} Praveen Humnabade. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
