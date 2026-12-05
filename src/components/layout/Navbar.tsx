"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/siteConfig";
import { GithubIcon } from "@/components/ui/Icons";
import { ThemeSelector } from "@/components/layout/ThemeSelector";

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const handleClose = () => setIsOpen(false);
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className="ui-header fixed top-0 left-0 right-0 z-50 border-b border-fg/20 bg-canvas text-fg"
    >
      <div className="ui-bar max-w-7xl mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" onClick={handleClose} className="ui-logo display flex items-center gap-2 text-base">
          {siteConfig.handle}
          <span className="h-3 w-3 bg-signal" aria-hidden="true" />
        </Link>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Main">
          {siteConfig.navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className="ui-navlink link-rule text-sm font-bold text-fg-300 hover:text-fg aria-[current=page]:text-fg"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeSelector />
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="hidden lg:block p-2 text-fg-300 hover:text-fg"
          >
            <GithubIcon className="w-5 h-5" />
          </a>

          <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="ui-menu-button lg:hidden border border-fg/30 px-4 py-2 text-sm font-bold cursor-pointer"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          {isOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {isOpen && (
        <nav
          className="ui-mobile-nav lg:hidden h-[calc(100dvh-4rem)] overflow-y-auto border-t border-fg/20 bg-canvas px-4 pb-8 sm:px-6"
          aria-label="Main"
        >
          {siteConfig.navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={handleClose}
              aria-current={isActive(item.href) ? "page" : undefined}
              className="ui-mobile-item display block border-b border-fg/20 px-2 py-5 text-2xl aria-[current=page]:bg-signal"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-line mt-8 w-full"
          >
            <GithubIcon className="w-4 h-4" />
            GitHub (@hichembtb)
          </a>
        </nav>
      )}
    </header>
  );
};
