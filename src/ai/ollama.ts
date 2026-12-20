
import axios from "axios";
import { settings } from "../config/settings";

interface OllamaResponse {
  message: {
    role: string;
    content: string;
  };
}

export async function generateAIReply(
  userMessage: string
): Promise<string> {
  const response = await axios.post<OllamaResponse>(
    settings.ollamaUrl,
    {
      model: settings.model,
      messages: [
        {
          role: "system",
          content: settings.systemPrompt,
        },
        {
          role: "user",
          content: userMessage,
        },
      ],
      stream: false,
    },
    {
      timeout: 120000,
    }
  );

  return response.data.message.content.trim();
}
