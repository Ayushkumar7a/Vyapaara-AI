"use client";

import React, { useEffect, useState } from "react";
import { Sparkles, Menu, X, ArrowRight } from "lucide-react";
import { signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";
import { auth, googleProvider, isFirebaseConfigured } from "../lib/firebase";

// Component imports
import DarkModeToggle from "../components/DarkModeToggle";
import Hero from "../components/Hero";
import ProblemSolution from "../components/ProblemSolution";
import Features from "../components/Features";
import Benefits from "../components/Benefits";
import HowItWorks from "../components/HowItWorks";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";
import EmailModal from "../components/EmailModal";
import ContactModal from "../components/ContactModal";
import DemoLoginModal from "../components/DemoLoginModal";
import Dashboard from "../components/Dashboard";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [showDemoLoginModal, setShowDemoLoginModal] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [user, setUser] = useState(null);
  const [view, setView] = useState("landing");

  // Authentication State Listener
  useEffect(() => {
    // Check if there is a mock session stored locally
    const mockUser = localStorage.getItem("mockUser");
    if (mockUser) {
      try {
        setUser(JSON.parse(mockUser));
        return;
      } catch (e) {
        localStorage.removeItem("mockUser");
      }
    }

    if (!isFirebaseConfigured || !auth) return;
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setUser({
          name: firebaseUser.displayName || "User",
          email: firebaseUser.email,
          picture: firebaseUser.photoURL || "https://api.dicebear.com/7.x/bottts/svg",
        });
      } else {
        setUser(null);
      }
    });
    return () => unsubscribe();
  }, []);

  const toast = (msg) => {
    setSubmitMessage(msg);
    setTimeout(() => setSubmitMessage(""), 4000);
  };

  const handleGoogleSignIn = async () => {
    if (!isFirebaseConfigured || !auth || !googleProvider) {
      setShowDemoLoginModal(true);
      return;
    }
    try {
      await signInWithPopup(auth, googleProvider);
      toast("✅ Signed in successfully!");
    } catch (err) {
      console.error("Google Authentication error:", err);
      toast("❌ Authentication failed. Please verify configurations.");
    }
  };

  const handleSignOut = async () => {
    localStorage.removeItem("mockUser");
    setUser(null);
    if (!auth) {
      toast("✅ Signed out successfully!");
      return;
    }
    try {
      await signOut(auth);
      toast("✅ Signed out successfully!");
    } catch (err) {
      console.error("Sign-out error:", err);
      toast("❌ Log out failed.");
    }
  };

  if (view === "dashboard" && user) {
    const isDemo = !isFirebaseConfigured || (typeof window !== "undefined" && !!localStorage.getItem("mockUser"));
    return (
      <Dashboard
        user={user}
        isDemo={isDemo}
        onSignOut={() => {
          handleSignOut();
          setView("landing");
        }}
        onBackToLanding={() => setView("landing")}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 transition-colors duration-300 relative overflow-hidden">
      {/* Background Mesh */}
      <div className="absolute top-0 left-0 right-0 h-[60rem] bg-gradient-to-b from-purple-500/5 via-indigo-500/5 to-transparent pointer-events-none -z-20"></div>

      {/* Navigation Header */}
      <nav className="fixed w-full z-40 bg-white/70 dark:bg-zinc-950/70 backdrop-blur-md border-b border-zinc-200/50 dark:border-zinc-800/50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center space-x-3 cursor-pointer">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/20 text-white">
                <Sparkles className="w-6 h-6 animate-pulse" />
              </div>
              <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-zinc-950 to-zinc-700 dark:from-white dark:to-zinc-300 bg-clip-text text-transparent">
                Vyapaara AI
              </span>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-1 bg-zinc-100/50 dark:bg-white/5 border border-zinc-200/30 dark:border-white/10 rounded-full px-2 py-1.5 backdrop-blur-sm">
              <a href="#features" className="px-4 py-2 rounded-full text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:bg-white dark:hover:bg-white/5 hover:text-zinc-950 dark:hover:text-white transition-all">
                Features
              </a>
              <a href="#solutions" className="px-4 py-2 rounded-full text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:bg-white dark:hover:bg-white/5 hover:text-zinc-950 dark:hover:text-white transition-all">
                Solutions
              </a>
              <a href="#pricing" className="px-4 py-2 rounded-full text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:bg-white dark:hover:bg-white/5 hover:text-zinc-950 dark:hover:text-white transition-all">
                Pricing
              </a>
              <button
                onClick={() => setShowContactModal(true)}
                className="px-4 py-2 rounded-full text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:bg-white dark:hover:bg-white/5 hover:text-zinc-950 dark:hover:text-white transition-all"
              >
                Contact
              </button>
            </div>

            {/* Desktop Auth and Theme Controls */}
            <div className="hidden md:flex items-center space-x-4">
              <DarkModeToggle />

              {user ? (
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setView("dashboard")}
                    className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-full font-bold text-xs shadow-md transition-all hover:scale-105"
                  >
                    Go to Dashboard
                  </button>
                  <div className="flex items-center space-x-3">
                    <img
                      src={user.picture}
                      alt={user.name}
                      className="w-9 h-9 rounded-full border-2 border-purple-500 shadow-sm"
                    />
                    <div className="flex flex-col text-left">
                      <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">{user.name}</span>
                      <button
                        onClick={handleSignOut}
                        className="text-[10px] text-zinc-400 hover:text-red-500 transition-colors font-medium text-left"
                      >
                        Sign Out
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <button
                    onClick={() => {
                      window.location.href = "/signup?mode=login";
                    }}
                    className="px-4 py-2 text-sm font-semibold text-zinc-600 dark:text-zinc-300 hover:text-purple-600 dark:hover:text-purple-300 transition-colors"
                  >
                    Login
                  </button>
                  <button
                    onClick={() => {
                      window.location.href = "/signup";
                    }}
                    className="px-6 py-2.5 bg-purple-600 hover:bg-purple-700 dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-purple-950 rounded-full font-bold text-sm shadow-md hover:scale-105 transition-all"
                  >
                    Sign Up
                  </button>
                </>
              )}
            </div>

            {/* Mobile Hamburger */}
            <div className="md:hidden flex items-center space-x-2">
              <DarkModeToggle />
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 text-zinc-500 hover:text-zinc-800 dark:hover:text-white rounded-lg hover:bg-zinc-100 dark:hover:bg-white/5 transition-colors"
                aria-label="Toggle Navigation"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-white dark:bg-zinc-950 border-t border-zinc-200/50 dark:border-zinc-800/50 py-4 px-6 space-y-3 shadow-lg">
            <a href="#features" className="block py-2.5 text-zinc-600 dark:text-zinc-300 hover:text-purple-600" onClick={() => setIsMenuOpen(false)}>
              Features
            </a>
            <a href="#solutions" className="block py-2.5 text-zinc-600 dark:text-zinc-300 hover:text-purple-600" onClick={() => setIsMenuOpen(false)}>
              Solutions
            </a>
            <a href="#pricing" className="block py-2.5 text-zinc-600 dark:text-zinc-300 hover:text-purple-600" onClick={() => setIsMenuOpen(false)}>
              Pricing
            </a>
            <button
              onClick={() => {
                setShowContactModal(true);
                setIsMenuOpen(false);
              }}
              className="block w-full text-left py-2.5 text-zinc-600 dark:text-zinc-300 hover:text-purple-600"
            >
              Contact
            </button>
            <div className="pt-4 border-t border-zinc-200/50 dark:border-zinc-800/50 flex flex-col gap-3">
              {user ? (
                <div className="flex flex-col gap-3 w-full">
                  <button
                    onClick={() => {
                      setView("dashboard");
                      setIsMenuOpen(false);
                    }}
                    className="w-full py-2.5 bg-purple-600 text-white rounded-xl font-bold text-center text-sm shadow-md"
                  >
                    Go to Dashboard
                  </button>
                  <div className="flex items-center justify-between pt-2 border-t border-zinc-100 dark:border-zinc-850">
                    <div className="flex items-center space-x-3">
                      <img src={user.picture} alt={user.name} className="w-8 h-8 rounded-full" />
                      <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">{user.name}</span>
                    </div>
                    <button
                      onClick={() => {
                        handleSignOut();
                        setIsMenuOpen(false);
                      }}
                      className="text-sm text-red-500 hover:underline"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <button
                    onClick={() => {
                      window.location.href = "/signup?mode=login";
                      setIsMenuOpen(false);
                    }}
                    className="w-full py-2.5 text-center text-sm font-semibold text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
                  >
                    Login
                  </button>
                  <button
                    onClick={() => {
                      window.location.href = "/signup";
                      setIsMenuOpen(false);
                    }}
                    className="w-full py-3 bg-purple-600 text-white rounded-xl font-bold text-center text-sm shadow-md hover:bg-purple-700 transition-colors"
                  >
                    Sign Up
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Main Sections */}
      <main>
        <Hero onGetStarted={() => setShowEmailModal(true)} onContact={() => setShowContactModal(true)} />
        <ProblemSolution />
        <Features />
        <Benefits />
        <HowItWorks />
        <CTASection onGetStarted={() => setShowEmailModal(true)} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Email / Contact / Demo Login Modals */}
      <EmailModal isOpen={showEmailModal} onClose={() => setShowEmailModal(false)} toast={toast} />
      <ContactModal isOpen={showContactModal} onClose={() => setShowContactModal(false)} toast={toast} />
      <DemoLoginModal
        isOpen={showDemoLoginModal}
        onClose={() => setShowDemoLoginModal(false)}
        onLoginSuccess={(profile, msg) => {
          setUser(profile);
          toast(msg);
          setView("dashboard");
        }}
      />

      {/* Toast Alert Box */}
      {submitMessage && (
        <div className="fixed bottom-6 right-6 z-50 animate-slide-in">
          <div className={`p-4 rounded-2xl border shadow-2xl backdrop-blur-md max-w-sm ${
            submitMessage.includes("❌") || submitMessage.includes("⚠️")
              ? "bg-red-50/95 dark:bg-red-950/40 border-red-200/50 dark:border-red-900/50 text-red-800 dark:text-red-200"
              : "bg-green-50/95 dark:bg-green-950/40 border-green-200/50 dark:border-green-900/50 text-green-800 dark:text-green-200"
          }`}>
            <p className="text-sm font-bold tracking-tight">{submitMessage}</p>
          </div>
        </div>
      )}
    </div>
  );
}
