"use client";

import React, { useEffect, useRef, useState } from "react";
import { X, Mail } from "lucide-react";
import { RECAPTCHA_SITE_KEY, isRecaptchaEnabled } from "../lib/recaptcha";

export default function ContactModal({ isOpen, onClose, toast }) {
  const [contactData, setContactData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [recaptchaLoaded, setRecaptchaLoaded] = useState(false);

  const contactRecaptchaRef = useRef(null);
  const contactWidgetId = useRef(null);

  // Load reCAPTCHA script — only once globally
  useEffect(() => {
    if (!isOpen || !isRecaptchaEnabled()) return;

    // Already loaded
    if (window.grecaptcha) {
      setRecaptchaLoaded(true);
      return;
    }

    // Script already appended by another modal
    if (document.querySelector('script[src*="recaptcha/api.js"]')) {
      const checkLoaded = setInterval(() => {
        if (window.grecaptcha) {
          setRecaptchaLoaded(true);
          clearInterval(checkLoaded);
        }
      }, 100);
      return () => clearInterval(checkLoaded);
    }

    const script = document.createElement("script");
    script.src = "https://www.google.com/recaptcha/api.js?render=explicit";
    script.async = true;
    script.defer = true;
    script.onload = () => setRecaptchaLoaded(true);
    document.body.appendChild(script);
    // Do NOT remove the script on cleanup — it's a shared global resource
  }, [isOpen]);

  // Render the reCAPTCHA widget
  useEffect(() => {
    if (!recaptchaLoaded || !isOpen || !contactRecaptchaRef.current) return;
    if (contactWidgetId.current !== null) return;
    if (!isRecaptchaEnabled()) return;

    const renderWidget = () => {
      try {
        if (contactRecaptchaRef.current && contactWidgetId.current === null) {
          contactWidgetId.current = window.grecaptcha.render(
            contactRecaptchaRef.current,
            {
              sitekey: RECAPTCHA_SITE_KEY,
              theme: "dark",
            }
          );
        }
      } catch (err) {
        console.error("reCAPTCHA Render Error (Contact):", err);
      }
    };

    if (window.grecaptcha?.render) {
      renderWidget();
    } else {
      window.grecaptcha?.ready(renderWidget);
    }

    return () => {
      if (contactWidgetId.current !== null) {
        try {
          window.grecaptcha?.reset(contactWidgetId.current);
        } catch {}
      }
      contactWidgetId.current = null;
      if (contactRecaptchaRef.current) {
        contactRecaptchaRef.current.innerHTML = "";
      }
    };
  }, [recaptchaLoaded, isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!contactData.name || !contactData.email || !contactData.message) {
      return toast("⚠️ Please fill in all fields.");
    }

    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactData.email);
    if (!isValidEmail) return toast("⚠️ Please enter a valid email address.");

    let token = "";
    if (
      isRecaptchaEnabled() &&
      window.grecaptcha &&
      contactWidgetId.current !== null
    ) {
      token = window.grecaptcha.getResponse(contactWidgetId.current);
      if (!token) return toast("⚠️ Please verify you are not a robot.");
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...contactData, recaptchaToken: token }),
      });

      const data = await response.json();
      if (response.ok && data.success) {
        toast("✅ Message sent! We will contact you soon.");
        setContactData({ name: "", email: "", message: "" });
        onClose();
      } else {
        toast(`❌ ${data.error || "Submission failed. Please try again."}`);
      }
    } catch (err) {
      console.error("Contact API submission error:", err);
      toast("❌ A connection error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
      if (
        isRecaptchaEnabled() &&
        window.grecaptcha &&
        contactWidgetId.current !== null
      ) {
        try {
          window.grecaptcha.reset(contactWidgetId.current);
        } catch {}
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 max-w-md w-full shadow-2xl relative max-h-[90vh] overflow-y-auto">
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
            <Mail className="w-7 h-7" />
          </div>
          <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">
            Get in Touch
          </h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Have questions? We reply within 24 hours.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            value={contactData.name}
            onChange={(e) =>
              setContactData({ ...contactData, name: e.target.value })
            }
            placeholder="Your Name"
            className="w-full px-4 py-4 rounded-xl bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-purple-500 text-zinc-950 dark:text-white placeholder-zinc-400"
            disabled={isSubmitting}
            required
          />

          <input
            type="email"
            value={contactData.email}
            onChange={(e) =>
              setContactData({ ...contactData, email: e.target.value })
            }
            placeholder="Email Address"
            className="w-full px-4 py-4 rounded-xl bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-purple-500 text-zinc-950 dark:text-white placeholder-zinc-400"
            disabled={isSubmitting}
            required
          />

          <textarea
            rows={4}
            value={contactData.message}
            onChange={(e) =>
              setContactData({ ...contactData, message: e.target.value })
            }
            placeholder="Your Message"
            className="w-full px-4 py-4 rounded-xl bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-purple-500 text-zinc-950 dark:text-white placeholder-zinc-400 resize-none"
            disabled={isSubmitting}
            required
          />

          {/* reCAPTCHA Container — only shown if configured */}
          {isRecaptchaEnabled() && (
            <div className="flex justify-center my-4">
              <div ref={contactRecaptchaRef} />
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-purple-600 hover:bg-purple-700 dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-purple-950 px-6 py-4 rounded-xl font-bold transition-all disabled:opacity-60"
          >
            {isSubmitting ? "Sending Message..." : "Send Message"}
          </button>
        </form>
      </div>
    </div>
  );
}
