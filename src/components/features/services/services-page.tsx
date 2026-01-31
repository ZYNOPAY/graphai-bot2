"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  BrainCircuit,
  Database,
  Globe,
  Layout,
  LineChart,
  Network,
  Search,
  Shield,
  Zap,
} from "lucide-react";
import {
  serviceHighlights,
  serviceList,
  serviceUseCaseGroups,
} from "@/lib/constants/services";

const highlightIcons = {
  "Graph Intelligence": Network,
  "Advanced Analytics": BarChart3,
  "AI-Native": Zap,
};

const serviceIcons = {
  "Graph Data Modeling": Database,
  "AI-Powered Search": Search,
  "Enterprise Security": Shield,
  "Visual Analytics": LineChart,
  "Global Scale": Globe,
  "Custom Workflows": Layout,
};

export default function ServicesPage() {
  return (
    <div className="bg-gradient-to-b from-white via-slate-50 to-white dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950">
      <section className="px-6 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-6xl flex-col gap-12">
          <div className="space-y-6">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex w-fit items-center rounded-full border border-slate-200 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 shadow-sm dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400"
            >
              GraphAI Services
            </motion.span>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-4"
            >
              <h1 className="text-4xl font-semibold tracking-tight text-gradient-title sm:text-5xl">
                Connected intelligence for modern enterprises
              </h1>
              <p className="max-w-3xl text-lg text-slate-600 dark:text-zinc-400">
                GraphAI powers connected data, advanced analytics, and AI-driven
                intelligence, helping teams understand complex relationships and
                make confident decisions faster.
              </p>
            </motion.div>
            <div className="grid gap-4 sm:grid-cols-3">
              {serviceHighlights.map((item, index) => {
                const Icon =
                  highlightIcons[item.title as keyof typeof highlightIcons] ||
                  BrainCircuit;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                    className="rounded-2xl border-2 border-blue-100 bg-white p-5 shadow-sm dark:border-zinc-700 dark:bg-zinc-900/50"
                  >
                    <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
                      <Icon size={18} />
                    </div>
                    <h3 className="text-base font-semibold text-blue-900 dark:text-blue-400">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
              className="space-y-2"
            >
              <h2 className="text-2xl font-semibold text-slate-900 dark:text-zinc-50">
                Our Services
              </h2>
              <p className="text-slate-600 dark:text-zinc-400">
                High-impact services tailored for connected data, AI systems,
                and regulated enterprise environments.
              </p>
            </motion.div>
            <div className="grid gap-6 md:grid-cols-2">
              {serviceList.map((service, index) => {
                const Icon =
                  serviceIcons[service.title as keyof typeof serviceIcons] ||
                  Zap;
                return (
                  <motion.div
                    key={service.title}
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
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                      {service.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
              className="space-y-3"
            >
              <h2 className="text-2xl font-semibold text-slate-900 dark:text-zinc-50">
                GraphAI Use Cases
              </h2>
              <p className="max-w-3xl text-slate-600 dark:text-zinc-400">
                GraphAI enables organizations to unlock deeper insights from
                connected data by combining graph intelligence, analytics, and
                AI-native architectures.
              </p>
            </motion.div>

            <div className="grid items-start gap-6 lg:grid-cols-2">
              {serviceUseCaseGroups.map((group, groupIndex) => (
                <motion.div
                  key={group.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: groupIndex * 0.1 }}
                  className="rounded-2xl border-2 border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/50"
                >
                  <h3 className="text-lg font-semibold text-blue-600 dark:text-blue-400">
                    {group.title}
                  </h3>
                  <div className="mt-5 space-y-5">
                    {group.items.map((item, itemIndex) => (
                      <motion.div
                        key={item.title}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.4,
                          delay: 0.2 + itemIndex * 0.05,
                        }}
                        className="rounded-xl border-l-4 border-blue-500 bg-slate-50 p-4 dark:bg-slate-800/50"
                      >
                        <h4 className="text-sm font-bold tracking-wide text-blue-600 dark:text-blue-400">
                          {item.title}
                        </h4>
                        <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">
                          {item.description}
                        </p>
                        {item.bullets ? (
                          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-600 dark:text-zinc-400">
                            {item.bullets.map((bullet) => (
                              <li key={bullet} className="marker:text-blue-500">
                                {bullet}
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl border border-slate-200 bg-slate-900 px-6 py-8 text-white shadow-lg dark:border-zinc-700 dark:bg-zinc-900/80"
            >
              <div className="space-y-3">
                <h3 className="text-xl font-semibold">Why GraphAI</h3>
                <p className="text-sm leading-relaxed text-slate-200">
                  GraphAI is a connected intelligence engine designed for
                  analytics, AI, and enterprise-scale innovation.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
