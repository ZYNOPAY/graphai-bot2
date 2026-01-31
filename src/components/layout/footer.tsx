"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="border-t border-blue-700 bg-blue-600 py-10 dark:border-zinc-800 dark:bg-zinc-950"
    >
      <div className="mx-auto max-w-6xl px-6 text-white sm:px-10 lg:px-16">
        {/* Products & Use Cases */}
        <div className="mb-10 grid gap-8 border-b border-white/20 pb-10 text-center md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <p className="text-sm font-bold uppercase tracking-wider text-white/70 dark:text-zinc-400">
              Products
            </p>
            <ul className="mt-3 space-y-1.5 text-sm text-white/90 dark:text-zinc-300">
              <li>GraphAI Data centre</li>
              <li>GraphAI Database</li>
              <li>Graph Analytics</li>
              <li>GraphAI Fleet Manager</li>
              <li>GraphAI Data Science</li>
              <li>Bloom</li>
              <li>GraphAIQL</li>
              <li>Cypher Query Language</li>
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <p className="text-sm font-bold uppercase tracking-wider text-white/70 dark:text-zinc-400">
              Use Cases
            </p>
            <ul className="mt-3 space-y-1.5 text-sm text-white/90 dark:text-zinc-300">
              <li>AI Systems</li>
              <li>Generative AI</li>
              <li>Knowledge Graph</li>
              <li>Pattern Matching</li>
              <li>Industrial & Use cases</li>
            </ul>
          </motion.div>
        </div>

        <div className="grid gap-8 text-center md:grid-cols-3">
          {/* Brand & Copyright */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <p className="text-lg font-semibold text-white dark:text-white">
              GraphAI
            </p>
            <p className="mt-1 text-sm text-white/80 dark:text-zinc-400">
              © {new Date().getFullYear()} All rights reserved.
            </p>
            <motion.a
              href="https://twitter.com/graphAIq"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-sm font-medium text-white/90 hover:text-white dark:text-zinc-300 dark:hover:text-blue-400"
              aria-label="Follow GraphAI on X (Twitter)"
              whileHover={{ x: 2 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              Follow us on X (Twitter)
            </motion.a>
          </motion.div>

          {/* Email */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <p className="text-sm font-bold uppercase tracking-wider text-white/70 dark:text-zinc-400">
              Email
            </p>
            <div className="mt-2 flex flex-col gap-1">
              <motion.a
                href="mailto:contact@graphai.com"
                className="text-sm text-white/90 hover:text-white dark:text-zinc-300 dark:hover:text-blue-400"
                aria-label="Email GraphAI"
                whileHover={{ x: 2 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                contact@graphai.com
              </motion.a>
              <motion.a
                href="mailto:enquiry@graphai.com.ng"
                className="text-sm text-white/90 hover:text-white dark:text-zinc-300 dark:hover:text-blue-400"
                aria-label="Email GraphAI Enquiries"
                whileHover={{ x: 2 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                enquiry@graphai.com.ng
              </motion.a>
            </div>
          </motion.div>

          {/* Phone */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <p className="text-sm font-bold uppercase tracking-wider text-white/70 dark:text-zinc-400">
              Phone
            </p>
            <div className="mt-2 flex flex-col gap-1">
              <motion.a
                href="tel:+447780634777"
                className="text-sm text-white/90 hover:text-white dark:text-zinc-300 dark:hover:text-blue-400"
                aria-label="Call GraphAI UK"
                whileHover={{ x: 2 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                +44 778 063 4777
              </motion.a>
              <motion.a
                href="tel:+447506365737"
                className="text-sm text-white/90 hover:text-white dark:text-zinc-300 dark:hover:text-blue-400"
                aria-label="Call GraphAI UK Alt"
                whileHover={{ x: 2 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                +44 750 636 5737
              </motion.a>
              <motion.a
                href="tel:+2348107887657"
                className="text-sm text-white/90 hover:text-white dark:text-zinc-300 dark:hover:text-blue-400"
                aria-label="Call GraphAI Nigeria"
                whileHover={{ x: 2 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                +234 810 788 7657
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.footer>
  );
}
