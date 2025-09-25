import { GoogleGenerativeAI } from "@google/genai";

const client = new GoogleGenerativeAI({ apiKey: process.env.GEMINI_API_KEY });

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Sirf POST allowed hai" });

  try {
    const { message } = req.body || {};
    if (!message) return res.status(400).json({ error: "Message missing hai" });

    const result = await client.models.generateContent({
      model: "gemini-2.0-flash",
      contents: [{ role: "user", parts: [{ text: message }] }]
    });

    const reply = result?.text || JSON.stringify(result);
    return res.status(200).json({ reply });
  } catch (err) {
    console.error("AI error:", err);
    return res.status(500).json({ error: "AI request failed" });
  }
}
