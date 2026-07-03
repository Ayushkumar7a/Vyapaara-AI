import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(request) {
  try {
    const { campaignName, campaignType } = await request.json();

    if (!campaignName || !campaignType) {
      return NextResponse.json(
        { success: false, error: "Campaign Name and Type are required." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey && apiKey !== "" && apiKey !== "YOUR_GEMINI_API_KEY") {
      try {
        const ai = new GoogleGenerativeAI(apiKey);
        const model = ai.getGenerativeModel({ model: "gemini-2.5-flash" });

        let prompt = "";
        if (campaignType === "email") {
          prompt = `Write a high-converting, professional, and engaging promotional email newsletter for a store campaign titled or featuring the product: "${campaignName}".
Include:
- A compelling subject line (with an emoji)
- A personalized greeting
- An exciting main body copy explaining the offer (add a 20% discount code: VYAPAARA20)
- A clear call-to-action (CTA) button text.
Keep it under 200 words.`;
        } else if (campaignType === "facebook") {
          prompt = `Write a highly engaging, click-worthy Facebook/Instagram social media ad copy for a product or sale named: "${campaignName}".
Include:
- A hook header with emojis
- Main ad body describing the benefit
- A clear call-to-action (e.g. "Shop Now")
Keep it punchy, visual, and short (under 120 words).`;
        } else {
          prompt = `Write a short, urgent, and action-oriented SMS/WhatsApp marketing alert message for the campaign: "${campaignName}".
Include a 20% discount code: VYAPAARA20 and a short link: vyap.ai/save.
Keep it strictly under 150 characters.`;
        }

        const result = await model.generateContent(prompt);
        const responseText = result.response.text();

        return NextResponse.json({
          success: true,
          copy: responseText,
        });
      } catch (geminiErr) {
        console.error("Gemini API Campaign Error:", geminiErr);
        return NextResponse.json(
          { success: false, error: "Error contacting Gemini API service." },
          { status: 500 }
        );
      }
    }

    // Fallback response if GEMINI_API_KEY is not configured
    let fallbackCopy = "";
    if (campaignType === "email") {
      fallbackCopy = `Subject: 🚀 Exclusive VIP Access: Get 20% Off ${campaignName}!

Hey VIP,

We have some exciting news! For a limited time only, we are offering our exclusive community 20% off on "${campaignName}". 

Simply use the code: VYAPAARA20 at checkout to unlock your savings.

Don't wait—this offer is only valid this weekend.

👉 [Shop ${campaignName} Now]`;
    } else if (campaignType === "facebook") {
      fallbackCopy = `🔥 LEVEL UP YOUR STYLE! 🔥

Meet the all-new ${campaignName}. Engineered for maximum performance and designed for everyday comfort.

For a limited time, get 20% off using code: VYAPAARA20.

✨ Free Shipping included.
🛍️ Click below to claim yours before it sells out!`;
    } else {
      fallbackCopy = `Vyapaara Alerts: Save 20% on ${campaignName} this weekend only! Use code VYAPAARA20 at checkout. Shop now: vyap.ai/save`;
    }

    return NextResponse.json({
      success: true,
      copy: fallbackCopy + "\n\n⚠️ (Using local fallback copy. Set GEMINI_API_KEY to generate live AI variations!)",
    });
  } catch (err) {
    console.error("Campaign API Route error:", err);
    return NextResponse.json(
      { success: false, error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
