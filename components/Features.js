"use client";

import React from "react";
import { Brain, TrendingUp, Target, BarChart, Users, Lock } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Analytics",
      description:
        "Advanced machine learning algorithms analyze your business metrics in real-time to uncover hidden insights and opportunities.",
      color: "from-purple-500 to-indigo-500",
    },
    {
      icon: TrendingUp,
      title: "Predictive Forecasting",
      description:
        "Stay ahead of market shifts with AI-driven predictive insights that help you make proactive business decisions.",
      color: "from-indigo-500 to-blue-500",
    },
    {
      icon: Target,
      title: "Smart Automation",
      description:
        "Automate repetitive tasks, emails, and inventory notifications, allowing your team to focus on strategic growth.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: BarChart,
      title: "Revenue Optimization",
      description:
        "Identify revenue leakages and optimize pricing dynamics based on real-time data-driven recommendation models.",
      color: "from-pink-500 to-rose-500",
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description:
        "A unified dashboard for seamless collaboration with live chat notifications and shared, customizable reports.",
      color: "from-orange-500 to-amber-500",
    },
    {
      icon: Lock,
      title: "Enterprise Security",
      description:
        "Rest easy with bank-grade encryption, secure user roles, and compliance features keeping your corporate data safe.",
      color: "from-teal-500 to-emerald-500",
    },
  ];

  return (
    <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background circles */}
      <div className="absolute inset-0 opacity-10 dark:opacity-20 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60rem] h-[60rem] bg-indigo-500/10 rounded-full filter blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-4 text-zinc-900 dark:text-white">
            Powerful Features for
            <span className="bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent"> Modern Businesses</span>
          </h2>
          <p className="text-xl text-zinc-600 dark:text-zinc-300 max-w-2xl mx-auto">
            Everything you need to transform your operations and sales channels with intelligent automation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group p-8 rounded-3xl bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 hover:bg-white dark:hover:bg-zinc-900/50 hover:border-purple-500/40 hover:shadow-xl dark:hover:shadow-2xl dark:hover:shadow-purple-500/10 transition-all duration-300 transform hover:-translate-y-1"
              >
                {/* Icon Container */}
                <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 text-white shadow-md shadow-purple-500/10 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-6 h-6" />
                </div>
                {/* Content */}
                <h3 className="text-xl font-bold mb-3 text-zinc-950 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
