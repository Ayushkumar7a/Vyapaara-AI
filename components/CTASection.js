"use client";

import React from "react";
import { CheckCircle, Rocket } from "lucide-react";

export default function CTASection({ onGetStarted }) {
  const points = ["14-day free trial", "No credit card required", "Cancel anytime"];

  return (
    <section
      id="pricing"
      className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Background Gradients */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-900/40 to-blue-900/40 dark:from-purple-950/20 dark:to-blue-950/20 backdrop-blur-sm -z-10"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50rem] h-[25rem] bg-gradient-to-r from-purple-600/10 to-blue-600/10 rounded-full filter blur-3xl -z-10"></div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="text-4xl sm:text-5xl font-extrabold mb-6 text-zinc-900 dark:text-white leading-tight">
          Ready to Transform Your Business?
        </h2>
        <p className="text-xl mb-12 text-zinc-600 dark:text-zinc-300 max-w-2xl mx-auto">
          Join thousands of smart businesses already leveraging Vyapaara AI to scale revenue and streamline operations.
        </p>

        {/* Feature List */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
          {points.map((point, index) => (
            <div key={index} className="flex items-center space-x-2 bg-white/50 dark:bg-white/5 backdrop-blur-sm border border-zinc-200 dark:border-white/10 px-4 py-2 rounded-full shadow-sm">
              <CheckCircle className="w-5 h-5 text-emerald-500" />
              <span className="text-zinc-700 dark:text-zinc-300 text-sm font-medium">{point}</span>
            </div>
          ))}
        </div>

        {/* Action Button */}
        <button
          onClick={onGetStarted}
          className="group px-12 py-5 bg-purple-600 dark:bg-white text-white dark:text-purple-950 rounded-full font-extrabold text-xl transition-all transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/30 dark:hover:shadow-white/20 inline-flex items-center space-x-3"
        >
          <span>Get Started Free</span>
          <Rocket className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </button>
      </div>
    </section>
  );
}
