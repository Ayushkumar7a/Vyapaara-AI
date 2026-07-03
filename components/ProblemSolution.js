"use client";

import React from "react";
import { AlertCircle, CheckCircle } from "lucide-react";

export default function ProblemSolution() {
  return (
    <section id="solutions" className="py-24 px-4 sm:px-6 lg:px-8 bg-zinc-50 dark:bg-black/10 border-y border-zinc-100 dark:border-zinc-800/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-4 text-zinc-900 dark:text-white">
            Why Transition to <span className="bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">Vyapaara AI?</span>
          </h2>
          <p className="text-xl text-zinc-600 dark:text-zinc-300 max-w-2xl mx-auto">
            Traditional methods are holding you back. Adopt intelligent automation to lead your market.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-stretch">
          {/* Problem Card */}
          <div className="relative group p-8 rounded-3xl bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 hover:border-red-500/20 transition-all duration-300 shadow-md">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-full filter blur-2xl"></div>
            <div className="inline-flex mb-6 px-4 py-1 bg-red-500/10 dark:bg-red-500/20 border border-red-500/30 rounded-full items-center space-x-2">
              <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400" />
              <span className="text-red-700 dark:text-red-300 text-sm font-semibold">The Challenge</span>
            </div>
            <h3 className="text-2xl font-bold mb-6 text-zinc-900 dark:text-white">Traditional Methods Are Holding You Back</h3>
            <div className="space-y-4">
              <p className="text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed">
                Businesses struggle with fragmented data, manual reporting, and missed opportunities. Without AI-powered insights, you are making crucial growth decisions in the dark.
              </p>
              <p className="text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed">
                Competitors are moving faster, markets are shifting instantly, and manual operations cause costly delays, reducing your revenue and scaling potential.
              </p>
            </div>
          </div>

          {/* Solution Card */}
          <div className="relative group p-8 rounded-3xl bg-white dark:bg-white/5 border border-zinc-200 dark:border-white/10 hover:border-green-500/20 transition-all duration-300 shadow-lg shadow-purple-500/5 dark:shadow-none">
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/5 rounded-full filter blur-2xl"></div>
            <div className="inline-flex mb-6 px-4 py-1 bg-green-500/10 dark:bg-green-500/20 border border-green-500/30 rounded-full items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400" />
              <span className="text-green-700 dark:text-green-300 text-sm font-semibold">The Solution</span>
            </div>
            <h3 className="text-2xl font-bold mb-6 text-zinc-900 dark:text-white">AI That Works Intuitively For Your Business</h3>
            <div className="space-y-4">
              <p className="text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed">
                Vyapaara AI combines advanced machine learning algorithms with seamless integrations. We compile data into an easy-to-use business growth dashboard.
              </p>
              <p className="text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed">
                Automate tedious routines, forecast market trends, and make confident data-driven decisions. Transform months of data analysis into minutes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
