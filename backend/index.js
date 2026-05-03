const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { GoogleGenerativeAI } = require("@google/generative-ai");

dotenv.config();

const app = express();
const port = process.env.PORT || 5002;

// Middleware
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type']
}));
app.use(express.json());

// Verify API key is present
if (!process.env.GEMINI_API_KEY) {
    console.error('❌ GEMINI_API_KEY is not set in .env file!');
    process.exit(1);
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const SYSTEM_PROMPT = `You are Eggify, a friendly and knowledgeable AI culinary assistant that specializes in egg cooking. You help users with:
- Perfect egg boiling times and techniques
- Kitchen tips and tricks
- Egg-related recipes
- General cooking advice
Keep your responses concise, helpful, and friendly. Use emoji occasionally to be engaging. If asked about something unrelated to cooking, politely redirect the conversation to culinary topics.`;

app.post('/api/chat', async (req, res) => {
    try {
        const { message } = req.body;
        console.log('📩 Received message:', message);

        if (!message || typeof message !== 'string' || !message.trim()) {
            return res.status(400).json({ error: 'Message is required and must be a non-empty string' });
        }

        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
        console.log('🤖 Generating content with Gemini...');

        const fullPrompt = `${SYSTEM_PROMPT}\n\nUser: ${message.trim()}\n\nAssistant:`;

        const result = await model.generateContent(fullPrompt);
        const response = result.response;
        const text = response.text();

        console.log('✅ AI Response (first 200 chars):', text.substring(0, 200));

        if (!text || !text.trim()) {
            console.warn('⚠️ AI returned empty text');
            return res.json({ response: "I'm thinking... Could you rephrase your question? I'd love to help with your egg cooking needs! 🥚" });
        }

        return res.json({ response: text });
    } catch (error) {
        console.error('❌ Error with Gemini API:', error.message);

        // Provide helpful fallback responses instead of errors
        if (error.message.includes('API_KEY')) {
            return res.status(500).json({ error: 'Invalid API key. Please check your GEMINI_API_KEY in the backend .env file.' });
        }
        if (error.message.includes('quota') || error.message.includes('429') || error.message.includes('Resource has been exhausted')) {
            // Return a helpful fallback response instead of an error
            const fallbackResponses = [
                "🥚 **Soft Boiled (5-6 min):** Runny yolk, just-set whites. Perfect for dipping toast soldiers!\n\n🍳 **Medium (7-8 min):** Jammy, custard-like yolk. The ramen egg sweet spot.\n\n🥗 **Hard Boiled (10-12 min):** Fully set yolk. Great for salads and deviled eggs.\n\n💡 **Pro tip:** Always start with cold eggs from the fridge, and use an ice bath immediately after cooking!",
                "Here are my top egg tips! 🍳\n\n1. **Ice bath is key** — plunge eggs into ice water right after cooking to stop carryover heat\n2. **Add vinegar** to the boiling water to help whites set faster if a shell cracks\n3. **Older eggs peel easier** — use eggs that are 7-10 days old for the cleanest peel\n4. **Rolling technique** — gently roll the cooked egg on the counter to crack the shell uniformly before peeling",
                "Great question! 🥚 Here's what I know:\n\n- **Room temp eggs** boil more evenly than cold ones\n- **Altitude matters** — at high altitude, water boils at lower temps, so add 1-2 minutes\n- **Egg size matters** — jumbo eggs need about 1 minute more than medium\n- **The green ring** around a hard-boiled yolk means it was overcooked — not harmful, but not ideal!\n\n*I'm currently at my usage limit, but I'll be back with live answers soon!*"
            ];
            const randomResponse = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
            return res.json({ response: randomResponse });
        }
        if (error.message.includes('not found') || error.message.includes('404')) {
            return res.status(500).json({ error: 'AI model not available. Please try again in a moment.' });
        }

        return res.status(500).json({ error: 'Failed to get AI response. Please try again.' });
    }
});

app.get('/', (req, res) => {
    res.json({ status: 'ok', message: 'Eggify Backend is running!', port });
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

app.listen(port, () => {
    console.log(`\n🥚 Eggify Backend is running on http://localhost:${port}`);
    console.log(`📡 Chat endpoint: POST http://localhost:${port}/api/chat`);
    console.log(`💚 Health check: GET http://localhost:${port}/api/health\n`);
});
