"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Search,
  ChevronRight,
  Phone,
  Mail,
  MapPin,
  User,
  ShieldCheck,
} from "lucide-react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { businessInfo } from "@/data/business-info";

interface NavbarProps {
  onOpenSearch?: () => void;
}

export default function Navbar({ onOpenSearch }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const pathname = usePathname();

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Keyboard shortcut listener (Cmd/Ctrl + K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenSearch?.();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onOpenSearch]);

  // Adjust state on route change without cascading effects
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMobileMenuOpen(false);
  }

  const closeAll = () => {
    setMobileMenuOpen(false);
  };

  const normalizedPath = pathname
    ? pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname
    : "/";

  const isRouteActive = (href: string) => {
    if (href === "/") return normalizedPath === "/";
    return normalizedPath === href || normalizedPath.startsWith(`${href}/`);
  };

  return (
    <header className="fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 font-manrope select-none">
      {/* 1. TOP ANNOUNCEMENT / STATUS BAR */}
      <div
        className={`bg-[#051422] border-b border-primary/20 text-white/80 transition-all duration-300 overflow-hidden ${isScrolled ? "max-h-0 opacity-0 py-0" : "max-h-12 opacity-100 py-1 sm:py-1.5"
          }`}
      >
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-12 flex items-center justify-between text-[10px] sm:text-[11px] font-medium">
          {/* Left: SLA Status & Nationwide coverage */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-primary-fixed-dim">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
              </span>
              <span className="font-bold tracking-wider uppercase text-[10px]">
                24/7 Emergency Dispatch SLA Active
              </span>
            </div>
            <div className="hidden md:flex items-center gap-1 text-white/60">
              <MapPin className="w-3 h-3 text-primary-fixed-dim" />
              <span>Pan-India Service &amp; Nationwide Delivery</span>
            </div>
          </div>

          {/* Right: Phone, Email & Admin Portal */}
          <div className="flex items-center gap-5">
            <a
              href={businessInfo.phoneLink}
              className="flex items-center gap-1 hover:text-cyan-300 transition-colors"
            >
              <Phone className="w-3 h-3 text-primary-fixed-dim" />
              <span>{businessInfo.phone}</span>
            </a>
            <a
              href={businessInfo.emailLink}
              className="hidden sm:flex items-center gap-1 hover:text-cyan-300 transition-colors"
            >
              <Mail className="w-3 h-3 text-primary-fixed-dim" />
              <span>{businessInfo.email}</span>
            </a>
            <Link
              href="/admin/login"
              className="flex items-center gap-1 text-white/50 hover:text-white transition-colors pl-2 border-l border-white/10"
              title="Administrator Portal"
            >
              <User className="w-3 h-3" />
              <span className="hidden lg:inline">Admin</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 2. MAIN NAVIGATION BAR */}
      <div
        className={`relative transition-all duration-300 ${isScrolled
          ? "bg-white/92 backdrop-blur-2xl border-b border-primary/15 shadow-[0_10px_30px_-10px_rgba(0,101,144,0.08)]"
          : "bg-white/85 backdrop-blur-xl border-b border-primary/10"
          }`}
      >
        <LayoutGroup id="navbar-active-indicator">
          <nav
            aria-label="Main Navigation"
            className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-12 flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] relative h-14 sm:h-16 lg:h-18 transition-all"
          >
            {/* LEFT CLUSTER: Home, Products, Services, Industries */}
            <div className="hidden lg:flex items-center justify-start gap-1 xl:gap-2" role="menubar">
              {/* Home */}
              <Link
                href="/"
                role="menuitem"
                aria-current={isRouteActive("/") ? "page" : undefined}
                onClick={closeAll}
                className={`px-3 py-2 rounded-xl text-xs xl:text-sm font-semibold tracking-tight transition-all relative ${isRouteActive("/")
                  ? "text-primary font-bold"
                  : "text-on-surface-variant hover:text-primary hover:bg-primary/5"
                  }`}
              >
                <span>Home</span>
                {isRouteActive("/") && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0.5 left-3 right-3 h-0.5 bg-primary rounded-full shadow-[0_0_8px_rgba(0,101,144,0.4)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>

              {/* Products */}
              <Link
                href="/products"
                role="menuitem"
                aria-current={isRouteActive("/products") ? "page" : undefined}
                onClick={closeAll}
                className={`px-3 py-2 rounded-xl text-xs xl:text-sm font-semibold tracking-tight transition-all relative ${isRouteActive("/products")
                  ? "text-primary font-bold"
                  : "text-on-surface-variant hover:text-primary hover:bg-primary/5"
                  }`}
              >
                <span>Products</span>
                {isRouteActive("/products") && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0.5 left-3 right-3 h-0.5 bg-primary rounded-full shadow-[0_0_8px_rgba(0,101,144,0.4)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>

              {/* Services */}
              <Link
                href="/services"
                role="menuitem"
                aria-current={isRouteActive("/services") ? "page" : undefined}
                onClick={closeAll}
                className={`px-3 py-2 rounded-xl text-xs xl:text-sm font-semibold tracking-tight transition-all relative ${isRouteActive("/services")
                  ? "text-primary font-bold"
                  : "text-on-surface-variant hover:text-primary hover:bg-primary/5"
                  }`}
              >
                <span>Services</span>
                {isRouteActive("/services") && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0.5 left-3 right-3 h-0.5 bg-primary rounded-full shadow-[0_0_8px_rgba(0,101,144,0.4)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>

              {/* Industries */}
              <Link
                href="/industries"
                role="menuitem"
                aria-current={isRouteActive("/industries") ? "page" : undefined}
                onClick={closeAll}
                className={`px-3 py-2 rounded-xl text-xs xl:text-sm font-semibold tracking-tight transition-all relative ${isRouteActive("/industries")
                  ? "text-primary font-bold"
                  : "text-on-surface-variant hover:text-primary hover:bg-primary/5"
                  }`}
              >
                <span>Industries</span>
                {isRouteActive("/industries") && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0.5 left-3 right-3 h-0.5 bg-primary rounded-full shadow-[0_0_8px_rgba(0,101,144,0.4)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            </div>

            {/* CENTER CLUSTER: Centered Brand Logo */}
            <div className="flex justify-center items-center relative z-20">
              <Link
                href="/"
                onClick={closeAll}
                className="flex items-center justify-center relative p-1 focus:outline-none transition-transform duration-200 hover:scale-[1.03] active:scale-95"
                aria-label="DADA'S I.T Services &amp; Security Solutions Home"
              >
                <div className="relative flex items-center gap-2 sm:gap-2.5 px-2.5 py-1 sm:px-4 sm:py-2">
                  <Image
                    src="/images/itdss-logo-cropped.png"
                    alt="DADA'S I.T Services & Security Solutions Official Logo"
                    width={42}
                    height={50}
                    priority
                    className="w-auto h-[36px] sm:h-[44px] lg:h-[50px] max-h-[50px] object-contain shrink-0"
                  />
                  <div className="flex flex-col text-left">
                    <span className="font-extrabold text-xs sm:text-base tracking-tight font-manrope leading-none text-on-surface flex items-center gap-0.5 sm:gap-1">
                      <span>DADA&apos;S</span>
                      <span className="text-primary font-black">I.T</span>
                    </span>
                    <span className="text-[7.5px] sm:text-[9px] uppercase font-bold tracking-wider sm:tracking-widest text-on-surface-variant/80 leading-none mt-0.5 sm:mt-1">
                      Services &amp; Security Solutions
                    </span>
                  </div>
                </div>
              </Link>
            </div>

            {/* RIGHT CLUSTER: Projects, About, Contact & Search */}
            <div className="hidden lg:flex items-center justify-end gap-1 xl:gap-2" role="menubar">
              {/* Projects */}
              <Link
                href="/projects"
                role="menuitem"
                aria-current={isRouteActive("/projects") ? "page" : undefined}
                onClick={closeAll}
                className={`px-3 py-2 rounded-xl text-xs xl:text-sm font-semibold tracking-tight transition-all relative ${isRouteActive("/projects")
                  ? "text-primary font-bold"
                  : "text-on-surface-variant hover:text-primary hover:bg-primary/5"
                  }`}
              >
                <span>Projects</span>
                {isRouteActive("/projects") && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0.5 left-3 right-3 h-0.5 bg-primary rounded-full shadow-[0_0_8px_rgba(0,101,144,0.4)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>

              {/* About */}
              <Link
                href="/about"
                role="menuitem"
                aria-current={isRouteActive("/about") ? "page" : undefined}
                onClick={closeAll}
                className={`px-3 py-2 rounded-xl text-xs xl:text-sm font-semibold tracking-tight transition-all relative ${isRouteActive("/about")
                  ? "text-primary font-bold"
                  : "text-on-surface-variant hover:text-primary hover:bg-primary/5"
                  }`}
              >
                <span>About</span>
                {isRouteActive("/about") && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0.5 left-3 right-3 h-0.5 bg-primary rounded-full shadow-[0_0_8px_rgba(0,101,144,0.4)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>

              {/* Contact */}
              <Link
                href="/contact"
                role="menuitem"
                aria-current={isRouteActive("/contact") ? "page" : undefined}
                onClick={closeAll}
                className={`px-3 py-2 rounded-xl text-xs xl:text-sm font-semibold tracking-tight transition-all relative ${isRouteActive("/contact")
                  ? "text-primary font-bold"
                  : "text-on-surface-variant hover:text-primary hover:bg-primary/5"
                  }`}
              >
                <span>Contact</span>
                {isRouteActive("/contact") && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0.5 left-3 right-3 h-0.5 bg-primary rounded-full shadow-[0_0_8px_rgba(0,101,144,0.4)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>

              {/* Divider & Search Trigger */}
              {onOpenSearch && (
                <div className="flex items-center gap-2 pl-2 border-l border-outline-variant/30">
                  <button
                    onClick={onOpenSearch}
                    aria-label="Search catalog and services"
                    title="Search (Cmd + K)"
                    className="p-2 rounded-xl text-on-surface-variant hover:text-primary hover:bg-primary/10 transition-colors focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
                  >
                    <Search className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {/* MOBILE CONTROLS (Search & Hamburger) */}
            <div className="flex lg:hidden items-center gap-1 sm:gap-2">
              {onOpenSearch && (
                <button
                  onClick={onOpenSearch}
                  aria-label="Search"
                  className="p-1.5 sm:p-2 rounded-xl text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors"
                >
                  <Search className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
                </button>
              )}

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? "Close menu" : "Open navigation menu"}
                className="p-1.5 sm:p-2 rounded-xl text-on-surface hover:text-primary hover:bg-surface-container transition-colors focus:outline-none"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                ) : (
                  <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
                )}
              </button>
            </div>
          </nav>
        </LayoutGroup>

        {/* Bottom Hairline Gradient Accent */}
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      </div>

      {/* 3. MOBILE NAVIGATION DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="lg:hidden bg-white/98 backdrop-blur-2xl border-b border-primary/20 shadow-2xl max-h-[85vh] overflow-y-auto"
          >
            <div className="p-5 space-y-4 max-w-lg mx-auto">
              {/* Emergency Hotline Header */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low border border-primary/20 text-xs">
                <div className="flex items-center gap-2 text-primary font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>24/7 SLA Hotline Active</span>
                </div>
                <a
                  href={businessInfo.phoneLink}
                  className="px-2.5 py-1 rounded-lg bg-primary text-white font-bold text-[10px]"
                >
                  Call Now
                </a>
              </div>

              {/* Mobile Links List */}
              <div className="space-y-1 text-sm font-semibold">
                <Link
                  href="/"
                  aria-current={isRouteActive("/") ? "page" : undefined}
                  onClick={closeAll}
                  className={`flex items-center justify-between p-3 rounded-xl transition-colors ${isRouteActive("/") ? "bg-primary/10 text-primary font-bold" : "hover:bg-surface-container"
                    }`}
                >
                  <span>Home</span>
                  <ChevronRight className="w-4 h-4 text-on-surface-variant/40" />
                </Link>

                <Link
                  href="/products"
                  aria-current={isRouteActive("/products") ? "page" : undefined}
                  onClick={closeAll}
                  className={`flex items-center justify-between p-3 rounded-xl transition-colors ${isRouteActive("/products")
                    ? "bg-primary/10 text-primary font-bold"
                    : "hover:bg-surface-container"
                    }`}
                >
                  <span>Products &amp; Hardware</span>
                  <ChevronRight className="w-4 h-4 text-on-surface-variant/40" />
                </Link>

                <Link
                  href="/services"
                  aria-current={isRouteActive("/services") ? "page" : undefined}
                  onClick={closeAll}
                  className={`flex items-center justify-between p-3 rounded-xl transition-colors ${isRouteActive("/services")
                    ? "bg-primary/10 text-primary font-bold"
                    : "hover:bg-surface-container"
                    }`}
                >
                  <span>Services &amp; AMC</span>
                  <ChevronRight className="w-4 h-4 text-on-surface-variant/40" />
                </Link>

                <Link
                  href="/projects"
                  aria-current={isRouteActive("/projects") ? "page" : undefined}
                  onClick={closeAll}
                  className={`flex items-center justify-between p-3 rounded-xl transition-colors ${isRouteActive("/projects")
                    ? "bg-primary/10 text-primary font-bold"
                    : "hover:bg-surface-container"
                    }`}
                >
                  <span>Projects &amp; Case Studies</span>
                  <ChevronRight className="w-4 h-4 text-on-surface-variant/40" />
                </Link>

                <Link
                  href="/industries"
                  aria-current={isRouteActive("/industries") ? "page" : undefined}
                  onClick={closeAll}
                  className={`flex items-center justify-between p-3 rounded-xl transition-colors ${isRouteActive("/industries")
                    ? "bg-primary/10 text-primary font-bold"
                    : "hover:bg-surface-container"
                    }`}
                >
                  <span>Industries Served</span>
                  <ChevronRight className="w-4 h-4 text-on-surface-variant/40" />
                </Link>

                <Link
                  href="/about"
                  aria-current={isRouteActive("/about") ? "page" : undefined}
                  onClick={closeAll}
                  className={`flex items-center justify-between p-3 rounded-xl transition-colors ${isRouteActive("/about")
                    ? "bg-primary/10 text-primary font-bold"
                    : "hover:bg-surface-container"
                    }`}
                >
                  <span>About Our Legacy</span>
                  <ChevronRight className="w-4 h-4 text-on-surface-variant/40" />
                </Link>

                <Link
                  href="/contact"
                  aria-current={isRouteActive("/contact") ? "page" : undefined}
                  onClick={closeAll}
                  className={`flex items-center justify-between p-3 rounded-xl transition-colors ${isRouteActive("/contact")
                    ? "bg-primary/10 text-primary font-bold"
                    : "hover:bg-surface-container"
                    }`}
                >
                  <span>Contact &amp; Support</span>
                  <ChevronRight className="w-4 h-4 text-on-surface-variant/40" />
                </Link>
              </div>

              {/* Mobile Actions: CTA & WhatsApp / Admin Login */}
              <div className="pt-3 border-t border-outline-variant/20 flex flex-col gap-2.5">
                <Link
                  href="/contact"
                  onClick={closeAll}
                  className="w-full py-3 bg-gradient-to-r from-primary to-secondary text-white text-center font-bold text-xs rounded-xl shadow-md"
                >
                  Request Enterprise Consultation
                </Link>

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={`${businessInfo.whatsappLink}?text=Hello%20DADA%27S%20I.T%20Team%2C%20I%20would%20like%20to%20inquire%20about%20your%20services`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 text-center bg-surface-container text-primary font-bold text-xs rounded-xl hover:bg-primary-container/20 transition-colors"
                  >
                    WhatsApp Chat
                  </a>
                  <Link
                    href="/admin/login"
                    onClick={closeAll}
                    className="py-2.5 text-center border border-outline-variant/40 text-on-surface-variant font-bold text-xs rounded-xl hover:bg-surface-container transition-colors"
                  >
                    Admin Login
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
