import axios from "axios";
import googleTTS from "google-tts-api";

export const generateAIResponse = async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({
        success: false,
        message: "Prompt is required",
      });
    }

    // TinyLlama response
    const response = await axios.post(
      "http://localhost:11434/api/generate",
      {
        model: "tinyllama",
        prompt: prompt,
        stream: false,
      }
    );

    const aiText = response.data.response;

    // Text → Audio
    const audioUrl = googleTTS.getAudioUrl(aiText, {
      lang: "en",
      slow: false,
      host: "https://translate.google.com",
    });

    res.json({
      success: true,
      response: aiText,
      audio: audioUrl,
    });

  } catch (error) {
    console.error("AI Error:", error.message);

    res.status(500).json({
      success: false,
      message: "AI generation failed",
    });
  }
};