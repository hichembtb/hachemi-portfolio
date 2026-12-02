"use client";

import React from "react";
import Link from "next/link";
import { archivo } from "@/app/fonts";
import { siteConfig } from "@/data/siteConfig";
import { ArrowUp, Mail, Smartphone } from "lucide-react";
import { GithubIcon, LinkedInIcon } from "@/components/ui/Icons";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className={`editorial ${archivo.variable} border-t border-white/20 bg-ink`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="display inline-flex items-center gap-3 text-white text-2xl">
              <span className="h-4 w-4 bg-signal" aria-hidden="true" />
              {siteConfig.name}
            </Link>
            <p className="text-neutral-400 text-sm max-w-md leading-relaxed">
              Mobile Application Developer specializing in Flutter, Dart, Firebase, and cross-platform architectures. Crafting high-performance digital products for startups and enterprises.
            </p>
            <p className="border-l-4 border-signal pl-3 text-sm font-bold text-white">{siteConfig.status}</p>
          </div>

          {/* Navigation Links */}
          <div className="space-y-3">
            <h3 className="text-white text-sm font-bold">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm text-neutral-400">
              {siteConfig.navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-white transition-colors inline-block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Links */}
          <div className="space-y-3">
            <h3 className="text-white text-sm font-bold">
              Connect & Social
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              <li>
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub (@hichembtb)</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <LinkedInIcon className="w-4 h-4" />
                  <span>LinkedIn (/in/hachemi-boutalbi)</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.links.playStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Smartphone className="w-4 h-4" />
                  <span>Google Play Developer</span>
                </a>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Get in Touch</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-neutral-400">
            © {new Date().getFullYear()} {siteConfig.name} ({siteConfig.handle}). All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-xs text-neutral-400 hover:text-white transition-colors px-3 py-2 border border-white/30 hover:bg-white hover:text-ink cursor-pointer"
            aria-label="Scroll to top of page"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
