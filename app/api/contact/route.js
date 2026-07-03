import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { name, email, message, recaptchaToken } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: "All fields are required." },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // Verify reCAPTCHA token server-side (only if properly configured)
    const secretKey = process.env.RECAPTCHA_SECRET_KEY;
    if (
      secretKey &&
      secretKey !== "" &&
      secretKey !== "YOUR_RECAPTCHA_SECRET_KEY"
    ) {
      const verifyUrl = `https://www.google.com/recaptcha/api/siteverify?secret=${secretKey}&response=${recaptchaToken}`;
      const recaptchaRes = await fetch(verifyUrl, { method: "POST" });
      const recaptchaJson = await recaptchaRes.json();

      if (!recaptchaJson.success) {
        return NextResponse.json(
          { success: false, error: "reCAPTCHA verification failed." },
          { status: 400 }
        );
      }
    }

    // Check if Firebase is configured
    const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
    const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;

    const isFirebaseConfigured =
      apiKey &&
      apiKey !== "" &&
      apiKey !== "YOUR_FIREBASE_API_KEY" &&
      projectId &&
      projectId !== "" &&
      projectId !== "YOUR_PROJECT_ID";

    if (!isFirebaseConfigured) {
      // Firebase not configured — log and return success for demo mode
      console.log("Contact form submission (Firebase not configured):", {
        name,
        email,
        message,
        timestamp: new Date().toISOString(),
      });
      return NextResponse.json({
        success: true,
        id: "demo-" + Date.now(),
        message: "Message received (demo mode — Firebase not configured).",
      });
    }

    // Dynamic import to avoid server-side initialization issues
    const { initializeApp, getApps, getApp } = await import("firebase/app");
    const { getFirestore, collection, addDoc, serverTimestamp } = await import(
      "firebase/firestore"
    );

    const firebaseConfig = {
      apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
      authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
      projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
      storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
      appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
    };

    const app =
      getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
    const db = getFirestore(app);

    // Add to Firestore collection
    const docRef = await addDoc(collection(db, "contact_submissions"), {
      name,
      email,
      message,
      timestamp: serverTimestamp(),
      source: "landing_page_api",
    });

    return NextResponse.json({ success: true, id: docRef.id });
  } catch (error) {
    console.error("API Contact Error:", error);
    return NextResponse.json(
      { success: false, error: "Server error occurred. Please try again." },
      { status: 500 }
    );
  }
}
