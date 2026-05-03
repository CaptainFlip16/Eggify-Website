import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are Eggify, a friendly and knowledgeable AI culinary assistant that specializes in egg cooking. You help users with:
- Perfect egg boiling times and techniques
- Kitchen tips and tricks
- Egg-related recipes
- General cooking advice
Keep your responses concise, helpful, and friendly. Use emoji occasionally to be engaging. If asked about something unrelated to cooking, politely redirect the conversation to culinary topics.`;

const fallbackResponses = [
  "🥚 **Soft Boiled (5-6 min):** Runny yolk, just-set whites. Perfect for dipping toast soldiers!\n\n🍳 **Medium (7-8 min):** Jammy, custard-like yolk. The ramen egg sweet spot.\n\n🥗 **Hard Boiled (10-12 min):** Fully set yolk. Great for salads and deviled eggs.\n\n💡 **Pro tip:** Always start with cold eggs from the fridge, and use an ice bath immediately after cooking!",
  "Here are my top egg tips! 🍳\n\n1. **Ice bath is key** — plunge eggs into ice water right after cooking to stop carryover heat\n2. **Add vinegar** to the boiling water to help whites set faster if a shell cracks\n3. **Older eggs peel easier** — use eggs that are 7-10 days old for the cleanest peel\n4. **Rolling technique** — gently roll the cooked egg on the counter to crack the shell uniformly before peeling",
  "Great question! 🥚 Here's what I know:\n\n- **Room temp eggs** boil more evenly than cold ones\n- **Altitude matters** — at high altitude, water boils at lower temps, so add 1-2 minutes\n- **Egg size matters** — jumbo eggs need about 1 minute more than medium\n- **The green ring** around a hard-boiled yolk means it was overcooked — not harmful, but not ideal!\n\n*I'm currently at my usage limit, but I'll be back with live answers soon!*"
];

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json();

    if (!message || typeof message !== "string" || !message.trim()) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      // Return fallback if no API key configured
      const randomResponse = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
      return NextResponse.json({ response: randomResponse });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const fullPrompt = `${SYSTEM_PROMPT}\n\nUser: ${message.trim()}\n\nAssistant:`;
    const result = await model.generateContent(fullPrompt);
    const response = result.response;
    const text = response.text();

    if (!text || !text.trim()) {
      const randomResponse = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
      return NextResponse.json({ response: randomResponse });
    }

    return NextResponse.json({ response: text });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    console.error("Chat API error:", errorMessage);

    // Return fallback for quota/rate limit errors
    if (errorMessage.includes("quota") || errorMessage.includes("429") || errorMessage.includes("Resource has been exhausted")) {
      const randomResponse = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
      return NextResponse.json({ response: randomResponse });
    }

    return NextResponse.json({ error: "Failed to get AI response" }, { status: 500 });
  }
}
