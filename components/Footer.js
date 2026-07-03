"use client";

import React from "react";
import { Sparkles } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-black/20 relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center text-white">
            <Sparkles className="w-5 h-5" />
          </div>
          <span className="text-lg font-bold text-zinc-900 dark:text-white">Vyapaara AI</span>
        </div>
        <div className="text-zinc-500 dark:text-zinc-400 text-sm">
          © {new Date().getFullYear()} Vyapaara AI. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
