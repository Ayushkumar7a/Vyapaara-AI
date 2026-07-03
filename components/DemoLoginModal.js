"use client";

import React, { useState } from "react";
import { X, Sparkles, User, Mail, ArrowRight } from "lucide-react";

export default function DemoLoginModal({ isOpen, onClose, onLoginSuccess }) {
  const [activeTab, setActiveTab] = useState("quick"); // "quick" or "custom"
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  if (!isOpen) return null;

  const handleQuickLogin = (role) => {
    const demoProfiles = {
      owner: {
        name: "Demo Business Owner",
        email: "owner@vyapaara.ai",
        picture: "https://api.dicebear.com/7.x/bottts/svg?seed=owner",
      },
      manager: {
        name: "Demo Store Manager",
        email: "manager@vyapaara.ai",
        picture: "https://api.dicebear.com/7.x/bottts/svg?seed=manager",
      },
    };

    const profile = demoProfiles[role] || demoProfiles.owner;
    localStorage.setItem("mockUser", JSON.stringify(profile));
    onLoginSuccess(profile, `✅ Logged in as ${profile.name}!`);
    onClose();
  };

  const handleCustomLogin = (e) => {
    e.preventDefault();
    if (!name || !email) return;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    const seed = name.toLowerCase().replace(/\s+/g, "-");
    const profile = {
      name,
      email,
      picture: `https://api.dicebear.com/7.x/bottts/svg?seed=${seed}`,
    };

    localStorage.setItem("mockUser", JSON.stringify(profile));
    onLoginSuccess(profile, `✅ Logged in successfully as ${name}!`);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 max-w-md w-full shadow-2xl relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-zinc-100 dark:hover:bg-white/10 rounded-full transition-colors text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4 text-white shadow-lg shadow-purple-500/20">
            <Sparkles className="w-7 h-7" />
          </div>
          <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">
            Sign In (Demo Mode)
          </h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Firebase is not configured. Choose a demo profile or customize your own.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-zinc-100 dark:border-zinc-800 mb-6">
          <button
            onClick={() => setActiveTab("quick")}
            className={`flex-1 pb-3 text-sm font-semibold border-b-2 transition-colors ${
              activeTab === "quick"
                ? "border-purple-500 text-purple-600 dark:text-purple-400"
                : "border-transparent text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
            }`}
          >
            Quick Select
          </button>
          <button
            onClick={() => setActiveTab("custom")}
            className={`flex-1 pb-3 text-sm font-semibold border-b-2 transition-colors ${
              activeTab === "custom"
                ? "border-purple-500 text-purple-600 dark:text-purple-400"
                : "border-transparent text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
            }`}
          >
            Custom Profile
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === "quick" ? (
          <div className="space-y-3">
            <button
              onClick={() => handleQuickLogin("owner")}
              className="w-full flex items-center justify-between p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-purple-500/50 hover:bg-purple-50/50 dark:hover:bg-purple-950/10 transition-all text-left group"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 dark:text-purple-400">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-zinc-800 dark:text-zinc-200">
                    Business Owner
                  </h4>
                  <p className="text-xs text-zinc-400">owner@vyapaara.ai</p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-zinc-400 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => handleQuickLogin("manager")}
              className="w-full flex items-center justify-between p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-purple-500/50 hover:bg-purple-50/50 dark:hover:bg-purple-950/10 transition-all text-left group"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-zinc-800 dark:text-zinc-200">
                    Store Manager
                  </h4>
                  <p className="text-xs text-zinc-400">manager@vyapaara.ai</p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-zinc-400 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        ) : (
          <form onSubmit={handleCustomLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2">
                Your Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. John Doe"
                className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-purple-500 text-zinc-950 dark:text-white placeholder-zinc-400 text-sm"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2">
                Business Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. john@company.com"
                className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-purple-500 text-zinc-950 dark:text-white placeholder-zinc-400 text-sm"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-700 dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-purple-950 py-3.5 rounded-xl font-bold transition-all text-sm flex items-center justify-center space-x-2"
            >
              <span>Sign In</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
