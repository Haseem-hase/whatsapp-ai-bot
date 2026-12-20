
import { Client, LocalAuth } from "whatsapp-web.js";
import type { Message } from "whatsapp-web.js";
import * as qrcode from "qrcode-terminal";

import { generateAIReply } from "../ai/ollama";

const client = new Client({
  authStrategy: new LocalAuth({
    clientId: "whatsapp-ai-bot",
  }),
  puppeteer: {
    headless: false,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  },
});

// Display QR code
client.on("qr", (qr: string) => {
  console.log("Scan this QR code using WhatsApp:");
  qrcode.generate(qr, { small: true });
});

// WhatsApp connected
client.on("ready", () => {
  console.log("WhatsApp AI Bot is ready!");
});

// Authentication errors
client.on("auth_failure", (message: string) => {
  console.error("WhatsApp authentication failed:", message);
});

// Connection status
client.on("disconnected", (reason: string) => {
  console.log("WhatsApp disconnected:", reason);
});

// Handle incoming messages
client.on("message", async (message: Message) => {
  try {
    // Ignore own messages and group messages
    if (message.fromMe || message.from.endsWith("@g.us")) {
      return;
    }

    const userMessage = message.body.trim();

    if (!userMessage) return;

    console.log("Incoming:", userMessage);

    // Generate AI response
    const aiReply = await generateAIReply(userMessage);

    console.log("AI reply:", aiReply);

    // Send reply
    await message.reply(aiReply);

  } catch (error) {
    console.error("Message processing error:", error);
  }
});

export function startWhatsApp(): void {
  client.initialize();
}
