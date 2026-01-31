"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const { theme, setTheme, resolvedTheme } = useTheme();

  const isDarkTheme = resolvedTheme === "dark";

  // Avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Chat", href: "/chat" },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <nav className="sticky top-0 z-50 border-b border-blue-700 bg-blue-600 dark:border-zinc-800 dark:bg-zinc-950/95 dark:backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-10 lg:px-16">
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Link href="/" className="flex items-center space-x-3">
            <Image
              src="/graphai-logo.png"
              alt="GraphAI Logo"
              width={52}
              height={52}
            />
            <span className="text-lg font-semibold text-white">GraphAI</span>
          </Link>
        </motion.div>

        <div className="hidden items-center space-x-8 text-base font-semibold text-white md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`relative pb-1 transition-colors hover:text-blue-100 dark:hover:text-blue-400 ${
                isActive(item.href) ? "text-white" : ""
              }`}
            >
              {item.label}
              {isActive(item.href) && (
                <motion.span
                  layoutId="navbar-underline"
                  className="absolute bottom-0 left-0 h-0.5 w-full bg-white dark:bg-blue-500"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </Link>
          ))}

          {mounted && (
            <button
              onClick={() => setTheme(isDarkTheme ? "light" : "dark")}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-500/20 text-white transition-colors hover:bg-blue-500/40 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
              aria-label="Toggle theme"
            >
              {isDarkTheme ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          )}
        </div>

        <div className="flex items-center space-x-4 md:hidden">
          {mounted && (
            <button
              onClick={() => setTheme(isDarkTheme ? "light" : "dark")}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-500/20 text-white transition-colors hover:bg-blue-500/40 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
              aria-label="Toggle theme"
            >
              {isDarkTheme ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          )}
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="rounded-full border border-blue-500 bg-blue-500/20 px-3 py-2 text-base text-white shadow-sm dark:border-zinc-700 dark:bg-zinc-800"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <motion.span
              animate={{ rotate: menuOpen ? 90 : 0 }}
              transition={{ duration: 0.2 }}
              className="inline-block"
            >
              ☰
            </motion.span>
          </motion.button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-menu"
              role="menu"
              aria-label="Primary"
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="absolute right-6 top-16 w-48 rounded-2xl border border-blue-700 bg-blue-600 p-4 shadow-xl dark:border-zinc-800 dark:bg-zinc-900 md:hidden"
            >
              <div className="flex flex-col space-y-2 text-sm font-semibold text-white">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      className={`block rounded-lg px-3 py-2 transition hover:bg-blue-500/40 dark:hover:bg-zinc-800 ${
                        isActive(item.href)
                          ? "bg-blue-500/60 text-white dark:bg-zinc-800 dark:text-blue-400"
                          : ""
                      }`}
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}
