"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, Sun, Moon, Monitor } from "lucide-react";
import { useTheme } from "next-themes";
import { business } from "@/lib/content";

interface HeaderProps {
  onEstimateClick?: () => void;
}

export default function Header({ onEstimateClick }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, setTheme, resolvedTheme } = useTheme();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/mass-save", label: "Mass Save" },
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact Us" },
    { href: "/service-areas", label: "Service Areas" },
  ];

  const quickLinks = [
    { label: "Reviews", href: "/reviews" },
    { label: "Media", href: "/media" },
  ];

  const closeMenu = () => setIsMenuOpen(false);

  // Reliable theme toggle:
  // - The button always flips between light and dark (what users expect from a toggle).
  // - We still show the "Monitor" icon while the user has not yet chosen a preference (i.e. still on "system").
  // - After the first click, we force a specific theme so the change is always visible and predictable.
  const toggleTheme = () => {
    // resolvedTheme is the one actually applied (light or dark).
    // If it's not available yet (very early hydration), do nothing.
    if (!resolvedTheme) return;

    const nextTheme = resolvedTheme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
  };

  const ThemeIcon = () => {
    // Show the system icon only while we are still following the OS/browser preference.
    if (theme === "system") return <Monitor className="h-4 w-4" />;
    // Otherwise show the actual current state.
    return resolvedTheme === "light" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />;
  };

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo - only logo, no company name text (Home link serves that purpose) */}
        <Link href="/" className="flex items-center gap-2" onClick={closeMenu}>
          <Image
            src="/logo.svg"
            alt={business.name}
            width={42}
            height={36}
            className="h-9 w-auto"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-accent-ice transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/reviews"
            className="hover:text-accent-wood transition-colors"
          >
            Reviews
          </Link>
          <Link
            href="/media"
            className="hover:text-accent-wood transition-colors"
          >
            Media
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Free Estimate CTA */}
          <button
            onClick={onEstimateClick}
            className="btn btn-primary btn-sm hidden sm:flex"
            aria-label="Open free estimate form"
          >
            Get a Free Estimate
          </button>

          {/* Theme Toggle — more visible in dark theme */}
          <button
            onClick={toggleTheme}
            className="btn btn-ghost p-2 border border-border/60 hover:border-border rounded-full"
            aria-label={`Toggle theme (current: ${resolvedTheme || theme || "system"})`}
            title="Toggle between light and dark mode"
          >
            <ThemeIcon />
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden btn btn-ghost p-2"
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <nav className="container flex flex-col py-4 text-sm">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="py-2.5 hover:text-accent-ice"
                onClick={closeMenu}
              >
                {link.label}
              </Link>
            ))}
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="py-2.5 hover:text-accent-ice"
                onClick={closeMenu}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 mt-2 border-t border-border">
              <button
                onClick={() => {
                  closeMenu();
                  onEstimateClick?.();
                }}
                className="btn btn-primary w-full justify-center"
              >
                Get a Free Estimate
              </button>
            </div>
            <div className="pt-2 text-xs text-muted">
              {business.phone} · {business.address}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
