"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  homeClients,
  homeHighlights,
  homeStats,
  homeSuccessStats,
} from "@/lib/constants/home";

export default function HomePage() {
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
              GraphAI Platform
            </motion.span>
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex flex-wrap items-center gap-3"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", delay: 0.3 }}
                  className="relative overflow-hidden rounded-2xl border-2 border-blue-100 bg-white p-2 shadow-sm dark:border-zinc-400/50 dark:bg-white dark:ring-1 dark:ring-zinc-300/50"
                >
                  <Image
                    src="/icon.png"
                    alt="GraphAI icon"
                    width={48}
                    height={48}
                    className="relative z-10 dark:brightness-110 dark:contrast-110"
                  />
                </motion.div>
                <h1 className="text-4xl font-semibold tracking-tight text-gradient-title sm:text-5xl">
                  GraphAI: Connected intelligence at enterprise scale
                </h1>
              </motion.div>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="max-w-3xl text-lg text-slate-600 dark:text-zinc-400"
              >
                GraphAI connects data, analytics, and AI to help organizations
                uncover hidden relationships, accelerate decisions, and operate
                with confidence across critical enterprise workflows.
              </motion.p>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <motion.div
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <Link
                  href="/chat"
                  className="inline-block rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-blue-700"
                >
                  Try the AI Assistant
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <Link
                  href="/services"
                  className="inline-block rounded-full border-2 border-blue-100 bg-white px-6 py-3 text-sm font-semibold text-blue-600 shadow-sm transition-colors hover:bg-blue-50 dark:border-blue-900/40 dark:bg-zinc-900 dark:text-blue-400 dark:hover:bg-zinc-800"
                >
                  Explore Services
                </Link>
              </motion.div>
            </motion.div>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {homeHighlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{
                  y: -4,
                  boxShadow: "0 10px 40px -10px rgba(0,0,0,0.1)",
                  borderColor: "rgb(59 130 246 / 0.5)",
                }}
                className="rounded-2xl border-2 border-blue-100 bg-white p-6 shadow-sm transition-all dark:border-zinc-700 dark:bg-zinc-900/50 dark:hover:border-blue-500/50"
              >
                <h2 className="text-lg font-semibold text-blue-600 dark:text-blue-400">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="grid gap-6 rounded-2xl border-2 border-blue-100 bg-white p-8 shadow-sm dark:border-blue-900/30 dark:bg-slate-900/50 md:grid-cols-3"
          >
            {homeStats.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                className="space-y-1.5 text-center"
              >
                <p className="text-lg font-semibold tracking-tight text-slate-900 dark:text-zinc-50">
                  {item.value}
                </p>
                <p className="text-sm text-slate-500 dark:text-zinc-400">
                  {item.label}
                </p>
              </motion.div>
            ))}
          </motion.div>

          <div className="space-y-8 pt-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <span className="inline-flex w-fit items-center rounded-full border border-slate-200 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 shadow-sm dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400">
                Customer Success
              </span>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl dark:text-zinc-50">
                Trusted by Industry Leaders
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
              className="grid gap-6 rounded-2xl border-2 border-blue-100 bg-gradient-to-br from-blue-50 to-slate-50 p-8 shadow-sm dark:from-zinc-900/50 dark:to-zinc-950 md:grid-cols-3"
            >
              {homeSuccessStats.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                  className="text-center"
                >
                  <p className="text-4xl font-bold text-gradient-stats sm:text-5xl">
                    {item.value}
                  </p>
                  <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">
                    {item.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <div className="relative space-y-8 pt-8 dark:overflow-hidden dark:rounded-2xl dark:border dark:border-zinc-700/50 dark:px-8 dark:py-10 dark:sm:px-10 dark:lg:px-12">
            <div
              className="pointer-events-none absolute inset-0 -z-10 hidden bg-zinc-950 bg-[length:120px_120px] bg-repeat dark:block [background-image:url('/bg-dark-pattern.svg')]"
              aria-hidden
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl dark:text-zinc-50">
                How Organizations Use GraphAI
              </h2>
              <p className="mt-3 text-lg text-slate-600 dark:text-zinc-400">
                Real-world impact across industries
              </p>
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {homeClients.map((client, index) => (
                <motion.div
                  key={client.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  whileHover={{
                    y: -4,
                    boxShadow: "0 10px 40px -10px rgba(0,0,0,0.1)",
                    borderColor: "rgb(59 130 246 / 0.5)",
                  }}
                  className="rounded-xl border-2 border-blue-100 bg-white p-5 shadow-sm transition-all dark:border-zinc-600 dark:bg-zinc-800 dark:backdrop-blur-sm dark:hover:border-blue-500/50"
                >
                  <div className="flex items-start gap-3">
                    {client.logo ? (
                      <div className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-lg bg-slate-100 ring-1 ring-slate-200/50 dark:bg-white dark:ring-zinc-400/50">
                        <Image
                          src={client.logo}
                          alt={`${client.name} logo`}
                          fill
                          className="object-contain p-1 dark:brightness-110 dark:contrast-110"
                          unoptimized
                        />
                      </div>
                    ) : (
                      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-blue-100 text-sm font-bold text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                        {client.name.charAt(0)}
                      </div>
                    )}
                    <div className="flex-1">
                      <h3 className="font-semibold text-blue-600 dark:text-blue-400">
                        {client.name}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-zinc-200">
                        {client.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
