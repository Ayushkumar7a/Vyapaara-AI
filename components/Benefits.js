"use client";

import React from "react";
import { TrendingUp, Clock, ShieldCheck, Zap } from "lucide-react";

export default function Benefits() {
  const stats = [
    {
      icon: TrendingUp,
      value: "35%+",
      label: "Average Revenue Boost",
      description: "AI-driven pricing and smart lead recommendations help accelerate sales conversion rates.",
      glow: "bg-emerald-500/10",
      textColor: "text-emerald-600 dark:text-emerald-400",
    },
    {
      icon: Clock,
      value: "15 hrs",
      label: "Saved per Week",
      description: "Automate reporting, email follow-ups, and repetitive operational checks smoothly.",
      glow: "bg-purple-500/10",
      textColor: "text-purple-600 dark:text-purple-400",
    },
    {
      icon: ShieldCheck,
      value: "99.9%",
      label: "Platform Uptime",
      description: "Robust infrastructure that ensures your business dashboard remains active and online.",
      glow: "bg-blue-500/10",
      textColor: "text-blue-600 dark:text-blue-400",
    },
    {
      icon: Zap,
      value: "10x",
      label: "Faster Data Insights",
      description: "Generate deep business analysis and trends instantly rather than waiting for manual audits.",
      glow: "bg-amber-500/10",
      textColor: "text-amber-600 dark:text-amber-400",
    },
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-zinc-50 dark:bg-black/20 border-t border-zinc-100 dark:border-zinc-800/50">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="group p-8 rounded-3xl bg-white dark:bg-white/5 border border-zinc-200 dark:border-white/10 hover:border-purple-500/30 transition-all duration-300 flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className={`w-12 h-12 ${stat.glow} rounded-2xl flex items-center justify-center mb-6`}>
                    <Icon className={`w-6 h-6 ${stat.textColor}`} />
                  </div>
                  <div className="text-4xl font-extrabold mb-2 text-zinc-950 dark:text-white group-hover:scale-105 transition-transform duration-300 origin-left">
                    {stat.value}
                  </div>
                  <div className="font-bold text-zinc-800 dark:text-zinc-200 mb-2">
                    {stat.label}
                  </div>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    {stat.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
