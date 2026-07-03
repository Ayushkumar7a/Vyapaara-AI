"use client";

import React from "react";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero({ onGetStarted, onContact }) {
  const benefits = [
    "AI-Powered Insights",
    "Predictive Analytics",
    "24/7 Virtual Assistant",
    "Revenue Optimization",
    "Automated Reporting",
    "Enterprise Security",
  ];

  return (
    <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center overflow-hidden">
      {/* Background Gradient Blurs */}
      <div className="absolute inset-0 opacity-30 dark:opacity-20 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[40rem] h-[40rem] bg-purple-600/30 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-10 right-1/4 w-[35rem] h-[35rem] bg-indigo-600/30 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-slow"></div>
      </div>

      <div className="max-w-7xl mx-auto text-center relative z-10">
        {/* Floating Badge */}
        <div className="inline-flex items-center space-x-2 bg-zinc-900/60 dark:bg-white/10 backdrop-blur-md border border-zinc-200/20 dark:border-white/20 rounded-full px-4 py-2 mb-8 shadow-lg shadow-purple-500/5 hover:scale-105 transition-transform duration-300">
          <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-300 animate-spin" style={{ animationDuration: "3s" }} />
          <span className="text-sm font-medium text-zinc-800 dark:text-zinc-200">AI-Powered Business Intelligence</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight tracking-tight text-zinc-900 dark:text-white">
          Revolutionize Your Business
          <br />
          <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 bg-clip-text text-transparent drop-shadow-sm">
            with AI-Powered Solutions
          </span>
        </h1>

        {/* Hero Subtitle */}
        <p className="text-lg sm:text-2xl mb-12 max-w-3xl mx-auto text-zinc-600 dark:text-zinc-300 leading-relaxed">
          Unlock the full potential of your business strategies with cutting-edge AI technology that drives growth, automates tasks, and maximizes efficiency.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <button
            onClick={onGetStarted}
            className="group px-8 py-4 bg-purple-600 dark:bg-white text-white dark:text-purple-950 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-xl hover:shadow-purple-500/30 dark:hover:shadow-white/20 flex items-center space-x-2"
          >
            <span>Start Building Now</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={onContact}
            className="px-8 py-4 bg-zinc-100 dark:bg-transparent text-zinc-800 dark:text-white border border-zinc-200 dark:border-white/30 rounded-full font-bold text-lg hover:bg-zinc-200 dark:hover:bg-white/10 transition-all backdrop-blur-sm shadow-sm"
          >
            Get In Touch
          </button>
        </div>

        {/* Badges Container */}
        <div className="mt-8 flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="flex items-center space-x-2 bg-zinc-100 dark:bg-white/5 backdrop-blur-sm border border-zinc-200 dark:border-white/10 rounded-full px-4 py-2 hover:bg-zinc-200/50 dark:hover:bg-white/10 hover:border-purple-500/30 transition-all duration-300 shadow-sm"
            >
              <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-300" />
              <span className="text-sm text-zinc-700 dark:text-zinc-200 font-medium">{benefit}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
