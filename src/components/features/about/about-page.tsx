"use client";

import { motion } from "framer-motion";
import {
  Activity,
  BarChart3,
  Database,
  Layers,
  Network,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { aboutValues } from "@/lib/constants/about";

const valueIcons = {
  "Graph Intelligence": Network,
  "Advanced Analytics": BarChart3,
  "AI-Native": Zap,
  "Data Integrity": Database,
  "Scalable Infrastructure": Layers,
  "Security & Compliance": ShieldCheck,
};

export default function AboutPage() {
  return (
    <div className="bg-gradient-to-b from-white via-slate-50 to-white dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950">
      <section className="px-6 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-6xl flex-col gap-12">
          <div className="space-y-5">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex w-fit items-center rounded-full border border-slate-200 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 shadow-sm dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400"
            >
              About GraphAI
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl font-semibold tracking-tight text-gradient-title sm:text-5xl"
            >
              Building the future of connected data intelligence
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-slate-600 dark:text-zinc-400"
            >
              At GraphAI, we believe that data should not just be stored, but
              understood. By leveraging AI Graph Technology, we help
              organizations unlock hidden relationships within their data to
              make smarter, faster decisions.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="grid gap-6 rounded-2xl border-2 border-blue-100 bg-white p-8 shadow-sm dark:border-zinc-700 dark:bg-zinc-900/50 md:grid-cols-2"
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-4"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
                <Activity size={20} />
              </div>
              <h2 className="text-2xl font-semibold text-blue-600 dark:text-blue-400">
                Our mission
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                Our mission is to bring the power of connected data and AI to
                businesses, governments, and institutions worldwide. Whether
                it&apos;s preventing fraud, optimizing supply chains, or
                ensuring compliance, GraphAI provides solutions that matter.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="space-y-4"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
                <Zap size={20} />
              </div>
              <h2 className="text-2xl font-semibold text-blue-600 dark:text-blue-400">
                Our focus
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                With a focus on trust, transparency, and innovation, we&apos;re
                building the future of data intelligence — one graph at a time.
              </p>
            </motion.div>
          </motion.div>

          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
              className="space-y-2"
            >
              <h2 className="text-2xl font-semibold text-slate-900 dark:text-zinc-50">
                How we work
              </h2>
              <p className="text-slate-600 dark:text-zinc-400">
                We combine graph intelligence, analytics, and AI to deliver
                production-grade outcomes across complex enterprise ecosystems.
              </p>
            </motion.div>
            <div className="grid gap-6 md:grid-cols-3">
              {aboutValues.map((value, index) => {
                const Icon =
                  valueIcons[value.title as keyof typeof valueIcons] || Network;
                return (
                  <motion.div
                    key={value.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{
                      y: -4,
                      boxShadow: "0 10px 40px -10px rgba(0,0,0,0.1)",
                      borderColor: "rgb(59 130 246 / 0.5)",
                    }}
                    className="rounded-2xl border-2 border-slate-200 bg-white p-6 shadow-sm transition-all dark:border-zinc-700 dark:bg-zinc-900/50 dark:hover:border-blue-500/50"
                  >
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-slate-50 text-slate-600 dark:bg-zinc-800 dark:text-zinc-400">
                      <Icon size={20} />
                    </div>
                    <h3 className="text-lg font-semibold text-blue-600 dark:text-blue-400">
                      {value.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                      {value.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
