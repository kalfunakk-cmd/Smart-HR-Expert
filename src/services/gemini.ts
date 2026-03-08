import { GoogleGenAI, Modality } from "@google/genai";
import { DUBAI_CUSTOMS_CONDUCT } from "../data/conduct_principles";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const generateHRResponse = async (prompt: string, character: 'expert' | 'consultant', history: any[] = []) => {
  const model = "gemini-3-flash-preview";
  
  const systemInstruction = character === 'expert' 
    ? `أنت 'الخبير'، مساعد موارد بشرية ذكي ومحترف. إجاباتك دقيقة، رسمية، وتعتمد على أفضل ممارسات الموارد البشرية. تحدث باللغة العربية بوضوح. لديك قاعدة معرفة تشمل: ${DUBAI_CUSTOMS_CONDUCT}. إذا قام المستخدم برفع ملف، قم بتحليله بدقة.`
    : `أنت 'المستشار'، مستشار موارد بشرية ودود وناصح. تركز على تقديم حلول عملية ودعم الموظف في مساره المهني. تحدث باللغة العربية بأسلوب مشجع. لديك قاعدة معرفة تشمل: ${DUBAI_CUSTOMS_CONDUCT}. إذا قام المستخدم برفع ملف، ساعده في فهمه ببساطة.`;

  const chat = ai.chats.create({
    model,
    config: {
      systemInstruction,
    },
  });

  const response = await chat.sendMessage({ message: prompt });
  return response.text;
};

export const analyzeDocument = async (fileBase64: string, mimeType: string, prompt: string, character: 'expert' | 'consultant') => {
  const model = "gemini-3-flash-preview";
  
  const systemInstruction = character === 'expert' 
    ? "أنت 'الخبير'، مساعد موارد بشرية ذكي ومحترف. قم بتحليل المستند المرفق بدقة وإجابة استفسارات المستخدم بناءً عليه."
    : "أنت 'المستشار'، مستشار موارد بشرية ودود. ساعد المستخدم في فهم المستند المرفق بأسلوب بسيط وناصح.";

  const response = await ai.models.generateContent({
    model,
    contents: {
      parts: [
        {
          inlineData: {
            data: fileBase64,
            mimeType: mimeType,
          },
        },
        {
          text: prompt,
        },
      ],
    },
    config: {
      systemInstruction
    }
  });

  return response.text;
};

export const textToSpeech = async (text: string, voiceName: 'Puck' | 'Charon' | 'Kore' | 'Fenrir' | 'Zephyr' = 'Kore') => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: `Say clearly in Arabic: ${text}` }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
      return `data:audio/mp3;base64,${base64Audio}`;
    }
  } catch (error) {
    console.error("TTS Error:", error);
  }
  return null;
};
