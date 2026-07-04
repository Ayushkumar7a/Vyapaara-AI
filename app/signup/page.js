"use client";

import React, { useState, useEffect } from "react";
import { Sparkles, ArrowLeft, ArrowRight, Lock } from "lucide-react";
import Link from "next/link";
import {
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { auth, googleProvider, isFirebaseConfigured } from "../../lib/firebase";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLogin, setIsLogin] = useState(false); // Toggle between Login and Signup

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("mode") === "login") {
        setIsLogin(true);
      }
    }
  }, []);

  const handleGoogleSignIn = async () => {
    if (!isFirebaseConfigured || !auth || !googleProvider) {
      // Mock login for demo purposes
      const demoProfile = {
        name: "Demo Business Owner",
        email: "demo@vyapaara.ai",
        picture: "https://api.dicebear.com/7.x/bottts/svg?seed=demo",
      };
      localStorage.setItem("mockUser", JSON.stringify(demoProfile));
      setMessage("✅ Sign-in successful (Demo Mode)! Redirecting...");
      setTimeout(() => {
        window.location.href = "/";
      }, 1500);
      return;
    }
    try {
      await signInWithPopup(auth, googleProvider);
      localStorage.removeItem("mockUser"); // Clear any mock sessions
      setMessage("✅ Sign-in successful! Redirecting...");
      setTimeout(() => {
        window.location.href = "/";
      }, 1500);
    } catch (err) {
      console.error(err);
      setMessage("❌ Google sign-in failed. Please try again.");
    }
  };

  const handleEmailAuth = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      return setMessage("⚠️ Please enter email and password.");
    }
    setIsSubmitting(true);
    setMessage("");

    if (!isFirebaseConfigured || !auth) {
      // Mock login/signup for demo purposes
      const nameFromEmail = email.split("@")[0];
      const capitalizedName =
        nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1);
      const demoProfile = {
        name: capitalizedName,
        email: email,
        picture: `https://api.dicebear.com/7.x/bottts/svg?seed=${nameFromEmail}`,
      };
      localStorage.setItem("mockUser", JSON.stringify(demoProfile));

      setMessage(
        isLogin
          ? "✅ Sign-in successful (Demo Mode)! Redirecting..."
          : "✅ Signup successful (Demo Mode)! Redirecting..."
      );
      setTimeout(() => {
        window.location.href = "/";
      }, 1500);
      setIsSubmitting(false);
      return;
    }

    try {
      if (isLogin) {
        // Real Firebase Sign In
        await signInWithEmailAndPassword(auth, email, password);
        localStorage.removeItem("mockUser"); // Clear mock session
        setMessage("✅ Sign-in successful! Redirecting...");
      } else {
        // Real Firebase Sign Up
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );
        localStorage.removeItem("mockUser"); // Clear mock session
        const nameFromEmail = email.split("@")[0];
        const capitalizedName =
          nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1);

        // Update Firebase profile display properties
        await updateProfile(userCredential.user, {
          displayName: capitalizedName,
          photoURL: `https://api.dicebear.com/7.x/bottts/svg?seed=${nameFromEmail}`,
        });
        setMessage("✅ Account created successfully! Redirecting...");
      }
      setTimeout(() => {
        window.location.href = "/";
      }, 1500);
    } catch (err) {
      console.error("Firebase auth error:", err);
      let friendlyMessage = `❌ Error: ${err.message}`;

      // Map Firebase Auth error codes to user-friendly diagnostics
      if (err.code === "auth/invalid-credential") {
        friendlyMessage = isLogin
          ? "❌ Invalid Credentials: The email or password entered does not match our records. If you don't have an account yet, click 'Sign Up' below to create one first!"
          : "❌ Registration Mismatch: The credentials supplied are invalid. Please check your inputs and try again.";
      } else if (err.code === "auth/email-already-in-use") {
        friendlyMessage = "❌ Email Already In Use: This account already exists. Please click 'Log In' below to sign in instead.";
      } else if (err.code === "auth/weak-password") {
        friendlyMessage = "❌ Weak Password: The password must be at least 6 characters long.";
      } else if (err.code === "auth/configuration-not-found") {
        friendlyMessage = "❌ Setup Pending: Firebase Authentication has not been initialized. Click 'Get Started' inside the Authentication section of your Firebase Console.";
      } else if (err.code === "auth/operation-not-allowed") {
        friendlyMessage = "❌ Sign-in Disabled: The requested Sign-in Method (Email/Password or Google) is disabled in your Firebase console. Enable it in settings.";
      }

      setMessage(friendlyMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 flex items-center justify-center p-4 relative overflow-hidden transition-colors duration-300">
      {/* Background blurs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full filter blur-3xl -z-10 animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full filter blur-3xl -z-10 animate-pulse-slow"></div>

      <div className="max-w-md w-full relative z-10">
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center space-x-2 text-sm text-zinc-500 hover:text-zinc-800 dark:hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Landing</span>
        </Link>

        {/* Card */}
        <div className="bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 shadow-2xl backdrop-blur-md">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center mx-auto mb-4 text-white shadow-lg shadow-purple-500/20">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight">
              {isLogin ? "Welcome Back" : "Create Account"}
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2">
              {isLogin
                ? "Sign in to access your business co-pilot."
                : "Start your 14-day free trial today."}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleEmailAuth} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2">
                Business Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full px-4 py-3.5 rounded-xl bg-zinc-100/50 dark:bg-white/5 border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-purple-500 text-zinc-950 dark:text-white"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3.5 rounded-xl bg-zinc-100/50 dark:bg-white/5 border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-purple-500 text-zinc-950 dark:text-white"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-bold transition-all flex items-center justify-center space-x-2 shadow-md shadow-purple-500/10"
            >
              <span>{isLogin ? "Sign In with Email" : "Sign Up with Email"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-zinc-200 dark:border-zinc-800"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-zinc-50 dark:bg-zinc-900 px-3 text-zinc-500">
                Or continue with
              </span>
            </div>
          </div>

          {/* Google signup */}
          <button
            onClick={handleGoogleSignIn}
            className="w-full py-3.5 border border-zinc-200 dark:border-zinc-800 rounded-xl hover:bg-zinc-100/50 dark:hover:bg-zinc-800/50 transition-all font-semibold flex items-center justify-center space-x-2 text-sm text-zinc-700 dark:text-zinc-300"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="currentColor"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="currentColor"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="currentColor"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>{isLogin ? "Sign In with Google" : "Sign Up with Google"}</span>
          </button>

          {/* Toggle Link */}
          <div className="text-center mt-6 text-xs text-zinc-500">
            {isLogin ? (
              <>
                Don't have an account?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setIsLogin(false);
                    setMessage("");
                  }}
                  className="text-purple-600 dark:text-purple-400 font-bold hover:underline"
                >
                  Sign Up
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setIsLogin(true);
                    setMessage("");
                  }}
                  className="text-purple-600 dark:text-purple-400 font-bold hover:underline"
                >
                  Log In
                </button>
              </>
            )}
          </div>

          {/* Feedback Message */}
          {message && (
            <div
              className={`mt-6 p-4 rounded-xl border text-sm text-center font-medium ${
                message.includes("❌") || message.includes("⚠️")
                  ? "bg-red-50/50 dark:bg-red-950/20 border-red-200 dark:border-red-900/30 text-red-800 dark:text-red-300"
                  : "bg-green-50/50 dark:bg-green-950/20 border-green-200 dark:border-green-900/30 text-green-800 dark:text-green-300"
              }`}
            >
              {message}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
