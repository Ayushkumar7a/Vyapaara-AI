# Vyapaara AI — AI-Powered Business Solutions & SaaS Dashboard

Vyapaara AI is a modern SaaS platform designed to empower e-commerce and retail business owners with real-time analytics, persistent AI-driven insights, and instant marketing campaign generation. Powered by Google Gemini and Google Firebase, it bridges the gap between raw store data and actionable marketing outcomes.

---

## 🌟 Core Features

### 1. 🤖 AI Co-pilot Chat Console (Gemini API)
* A persistent, 24/7 intelligent business assistant loaded with real-time store metrics (revenue, conversion rates, order counts, stock levels).
* Tailors recommendations, answers custom inquiries, and provides forecasts directly from the dashboard.
* Powered by the **Gemini 2.5 Flash** model.

### 2. 📢 AI Campaign Generator
* Instantly drafts high-converting marketing materials based on campaign name/product inputs.
* Supports multiple channels:
  * **📧 Email Newsletters**: Includes engaging subject lines and customizable promo codes.
  * **📱 Social Ad Copy**: High-converting hooks and button CTA copy for Facebook/Instagram ads.
  * **💬 SMS Alerts**: Punchy text reminders optimized for WhatsApp/SMS under 150 characters.

### 3. ⚡ Real-Time Firestore Sync & Order Simulation
* Real-time dashboard synchronization keeps metrics, charts, and transaction feeds updated dynamically using **Firebase Cloud Firestore**.
* Includes a **"Simulate Store Sale"** console button that increments revenue and orders directly in Firestore, updating all metrics and trend graphs instantly across connected clients.

### 4. 🔐 Secure Dual-Mode Authentication (Firebase Auth)
* Supports Email/Password registration/login and single-click Google Sign-In.
* Safe development fallback: Automatically activates a local sandbox **"Demo Mode"** if credentials are not configured, enabling full system testing out-of-the-box.

### 🛡️ Bot Protection (Google reCAPTCHA v2)
* Secures Waitlist and Contact form submissions using the **reCAPTCHA v2 Checkbox ("I'm not a robot")** validation.

---

## ⚙️ Configuration & Environment Setup

To run this project, copy `.env.local.example` to `.env.local` and populate it with your keys:

```env
# Client-Side Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# reCAPTCHA Configuration (v2 Checkbox)
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=your_v2_checkbox_site_key
RECAPTCHA_SECRET_KEY=your_v2_checkbox_secret_key

# Gemini API Configuration
GEMINI_API_KEY=your_gemini_api_key
```

### Setup Steps
1. **Firebase**: Create a project in the [Firebase Console](https://console.firebase.google.com/), add a **Web App**, copy your credentials, and enable **Firestore Database** and **Authentication** (enable Email/Password and Google sign-in methods).
2. **reCAPTCHA**: Go to [Google reCAPTCHA Console](https://www.google.com/recaptcha/admin), create a key pair selecting **reCAPTCHA v2 -> "I'm not a robot" Checkbox**, and register your domain (e.g. `localhost`).
3. **Gemini**: Create a key in [Google AI Studio](https://aistudio.google.com/).

---
## 🚀 live link
https://vyapaara-ai.vercel.app/

## 🚀 How to Run Locally

### Prerequisites
* [Node.js](https://nodejs.org/) (v18+ recommended)
* npm (bundled with Node)

### Installation
1. Clone this repository:
   ```bash
   git clone https://github.com/Ayushkumar7a/Vyapaara-AI.git
   cd Vyapaara-AI
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Access the app at `http://localhost:3000`.

---

## 🛠️ Build for Production
To generate an optimized production bundle:
```bash
npm run build
npm run start
```
