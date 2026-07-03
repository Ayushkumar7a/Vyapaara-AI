import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const SYSTEM_INSTRUCTION = `
You are "Vyapaara AI Co-pilot", a helpful, professional, and friendly AI business assistant integrated into the Vyapaara AI dashboard.
The user is viewing their store dashboard. The current real-time store metrics are:
- Monthly Revenue: $24,580 (trending +12.4% up this month)
- Store Traffic: 12,840 visits (+8.2% up)
- Total Orders: 342 orders (+18.1% up)
- Average Order Value: ~$71.87
- Conversion Rate: ~2.66%
- Best-selling product: "Wireless Headphones" (only 12 items left in stock, projected to sell out in 4 days)
- Secondary product: "Bluetooth Speakers" (needs a campaign boost)
- Peak store hours: Fridays 7:00 PM - 9:00 PM

Answer the user's business questions, help them analyze these metrics, suggest inventory decisions, or outline marketing strategies. 
Keep your responses short, professional, and actionable (maximum 3-4 sentences). Use appropriate emojis.
`;

export async function POST(request) {
  try {
    const { message, history } = await request.json();

    if (!message) {
      return NextResponse.json(
        { success: false, error: "Message is required." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey && apiKey !== "" && apiKey !== "YOUR_GEMINI_API_KEY") {
      // Use real Gemini API
      try {
        const ai = new GoogleGenerativeAI(apiKey);
        const model = ai.getGenerativeModel({
          model: "gemini-2.5-flash",
          systemInstruction: SYSTEM_INSTRUCTION,
        });

        // Convert chat history format for Gemini if provided
        const contents = [];
        if (history && Array.isArray(history)) {
          history.forEach((msg) => {
            contents.push({
              role: msg.sender === "user" ? "user" : "model",
              parts: [{ text: msg.text }],
            });
          });
        }
        // Add current user message
        contents.push({
          role: "user",
          parts: [{ text: message }],
        });

        const result = await model.generateContent({ contents });
        const responseText = result.response.text();

        return NextResponse.json({ success: true, text: responseText });
      } catch (geminiError) {
        console.error("Gemini API Error:", geminiError);
        // Fall back to rule-based engine if API call fails
      }
    }

    // Smart Local Fallback Response Engine
    const query = message.toLowerCase().trim();
    let reply = "";

    if (query.match(/^(hello|hi|hey|greetings|who are you|what is this)/)) {
      reply = "🤖 Hello! I am your Vyapaara AI Co-pilot. Ask me anything about your revenue forecasts, inventory stock, or starting a marketing campaign.";
    } else if (query.includes("revenue") || query.includes("sales") || query.includes("earn") || query.includes("profit")) {
      reply = "📊 Revenue Analytics: Your monthly revenue is at $24,580 (+12.4% growth). I project a 15% increase next month if you launch the weekend flash sale campaign.";
    } else if (query.includes("stock") || query.includes("inventory") || query.includes("headphones") || query.includes("item")) {
      reply = "📦 Inventory Check: 'Wireless Headphones' has only 12 items left and will sell out in 4 days. I recommend automating restock now to prevent checkout losses.";
    } else if (query.includes("traffic") || query.includes("visitor") || query.includes("view") || query.includes("customer")) {
      reply = "📈 Traffic Report: Store traffic is up 8.2% to 12,840 visits. Peak hours are Fridays from 7:00 PM to 9:00 PM. Setting up exit-intent popups could boost checkout rates by 3%.";
    } else if (query.includes("marketing") || query.includes("campaign") || query.includes("ad") || query.includes("email")) {
      reply = "✉️ Marketing Idea: Your last newsletter had a 24% open rate and 45 checkout conversions. I suggest scheduling a 'Summer Sale' email campaign to VIP segments.";
    } else if (query.includes("conversion") || query.includes("rate") || query.includes("checkout")) {
      reply = "🛒 Checkout funnels are converting at 2.66% (+1.5% improvement). Automating WhatsApp cart recovery reminders can rescue up to 18% of abandoned checkouts.";
    } else {
      reply = `🤖 Co-pilot: I analyzed your query about "${message}". I suggest optimizing your checkout funnel or restocking your top-selling products. 

⚠️ Note: To enable fully intelligent and unrestricted AI chat responses, please configure your GEMINI_API_KEY in the .env.local file!`;
    }

    return NextResponse.json({ success: true, text: reply });
  } catch (error) {
    console.error("API Chat Error:", error);
    return NextResponse.json(
      { success: false, error: "Server error occurred. Please try again." },
      { status: 500 }
    );
  }
}
