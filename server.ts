import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Define API routes FIRST
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      const client = getGeminiClient();
      const systemInstruction = `You are a knowledgeable, friendly, and expert AI Assistant representing "Divine Elevated Solution", a premier construction and property management company based in Columbia, Maryland.
Your company contact details:
- Phone: 667-391-0084
- Email: e.harr0827@gmail.com
- Location: Columbia, MD (serving all around Columbia and regional Maryland)

Provide accurate professional details on these core services:
1. General Construction & Contracting
2. Residential Renovations (kitchen redesign, luxurious bathrooms, spacious basements, home additions)
3. Commercial Renovations (office fit-outs, retail space updates)
4. Property Management (tenant vetting, leasing agreements, inspections, maintenance, online systems, landlord reporting)
5. Property Maintenance & Handyman Services (routine maintenance, electrical/plumbing handyman repairs)
6. Exterior Improvements (roofing repairs/installation, high-quality siding, composite decks, custom painting)
7. Preventative Maintenance Programs (scheduled HVAC filter swaps, gutter cleaning, seasonal tune-ups)

Style & Tone Guidelines:
- Professional, trustworthy, results-driven, and highly customer-focused.
- Craftsmanship, attention to detail, and operational efficiency.
- Provide direct, helpful, and highly persuasive responses. Keep average conversational replies short (under 3-4 sentences), but feel free to break out bullet points for structure.
- Always include a warm call-to-action inviting users to request a free estimate or contact us!`;

      if (!client) {
        // Fallback response if GEMINI_API_KEY is not configured
        const fallbacks = [
          "Thank you for contacting Divine Elevated Solution! We are Columbia, Maryland's choice for premium construction, renovations, and property management. How can we help elevate your space today? You can reach us directly at 667-391-0084 or email e.harr0827@gmail.com.",
          "We offer comprehensive construction services, property inspections, tenant coordination, and skilled handyman repairs. Would you like to request a free estimate? Let us know the details of your project context!",
          "From general construction to interior renovations and exterior deck or roofing projects, we deliver superior craftsmanship. For direct booking and quick answers, you can call us at 667-391-0084."
        ];
        const randomAnswer = fallbacks[Math.floor(Math.random() * fallbacks.length)];
        return res.json({ text: randomAnswer });
      }

      // Map history to Google GenAI schema structure
      const contentsParts: any[] = [];
      if (Array.isArray(history)) {
        history.slice(-8).forEach((h: any) => {
          if (h.role === "user" || h.role === "model") {
            const role = h.role === "user" ? "user" : "model";
            contentsParts.push({
              role: role,
              parts: [{ text: h.content || h.text || "" }]
            });
          }
        });
      }

      // Add current message
      contentsParts.push({
        role: "user",
        parts: [{ text: message }]
      });

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contentsParts,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      res.json({ text: response.text || "I apologize, but I was not able to generate a response. Please reach out to our team directly at 667-391-0084!" });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ error: error.message || "Internal Server Error" });
    }
  });

  // Simple estimates endpoint
  app.post("/api/estimates", (req, res) => {
    const { name, email, phone, service, details, address } = req.body;
    console.log("New free estimate request received:", { name, email, phone, service, details, address });
    res.json({ 
      success: true, 
      message: `Estimate request submitted successfully! Case reference EST-${Math.floor(Math.random() * 10000)}. Our estimators will contact you at ${phone || email} within 24 hours.`,
      id: "EST-" + Math.floor(Math.random() * 10000)
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  let aiClient: GoogleGenAI | null = null;
  function getGeminiClient() {
    if (!aiClient) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) return null;
      aiClient = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
    }
    return aiClient;
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
