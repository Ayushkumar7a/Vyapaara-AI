"use client";

import React from "react";
import { ArrowRight, Database, Settings, BarChart3 } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      step: "01",
      icon: Database,
      title: "Connect Your Channels",
      description: "Integrate your store API, inventory logs, or CSV data securely with our AI connector.",
    },
    {
      step: "02",
      icon: Settings,
      title: "Configure Co-Pilot Rules",
      description: "Select key KPIs, alert triggers, and preferences. No programming knowledge required.",
    },
    {
      step: "03",
      icon: BarChart3,
      title: "Analyze and Grow",
      description: "Receive real-time insights, automated customer engagement, and WhatsApp status reports.",
    },
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-4 text-zinc-900 dark:text-white">
            Simple 3-Step Setup
          </h2>
          <p className="text-xl text-zinc-600 dark:text-zinc-300 max-w-2xl mx-auto">
            Get your AI business co-pilot configured and active in less than 10 minutes.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Connector Line (visible on desktop) */}
          <div className="hidden md:block absolute top-1/2 left-[15%] right-[15%] h-[2px] bg-zinc-200 dark:bg-zinc-800 -z-10 -translate-y-12"></div>

          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center text-center p-8 rounded-3xl bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 hover:border-purple-500/20 transition-all duration-300 relative group"
              >
                {/* Step indicator */}
                <span className="absolute top-4 right-6 text-zinc-300 dark:text-zinc-700 font-extrabold text-lg select-none">
                  {item.step}
                </span>

                {/* Icon Container */}
                <div className="w-16 h-16 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl flex items-center justify-center mb-6 text-purple-600 dark:text-purple-300 shadow-md group-hover:scale-110 group-hover:bg-purple-50 dark:group-hover:bg-purple-950/20 transition-all duration-300">
                  <Icon className="w-8 h-8" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-3 text-zinc-950 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed text-sm">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
