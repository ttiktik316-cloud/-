
import { GoogleGenAI, Type } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Safely initialize the AI client
const getAiClient = () => {
  if (!apiKey) {
    console.error("API Key is missing. Smart features will not work.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const generateSmartSchedule = async (gradeLevel: string, subjects: string[]): Promise<any> => {
  const ai = getAiClient();
  if (!ai) return { error: "API Key Missing" };

  // We explicitly list the Arabic days to ensure the AI output matches the UI keys
  const prompt = `Create a weekly school schedule for Grade ${gradeLevel}. 
  The subjects are: ${subjects.join(", ")}. 
  There are 6 periods per day.
  IMPORTANT: You must use the exact Arabic day names provided in the schema enum.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            schedule: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  // Enum ensures strict adherence to the keys used in SmartSchedule.tsx
                  day: { 
                    type: Type.STRING, 
                    enum: ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس"] 
                  },
                  period: { type: Type.INTEGER },
                  subject: { type: Type.STRING },
                  teacher: { type: Type.STRING, description: "Name of the teacher in Arabic" }
                }
              }
            }
          }
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text);

  } catch (error) {
    console.error("Error generating schedule:", error);
    throw error;
  }
};

export const analyzeStudentPerformance = async (studentName: string, grades: Record<string, number>) => {
  const ai = getAiClient();
  if (!ai) return "API Key Missing";

  const prompt = `Analyze the performance of student ${studentName} based on these grades: ${JSON.stringify(grades)}. 
  Provide a brief, encouraging summary in Arabic for the parents.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error analyzing performance:", error);
    return "حدث خطأ أثناء تحليل البيانات.";
  }
};

export const chatWithAI = async (message: string, history: any[]) => {
  const ai = getAiClient();
  if (!ai) return "نعتذر، خدمة الذكاء الاصطناعي غير متوفرة حالياً.";

  try {
    // For simplicity in this stateless demo, we just send the message + basic system instruction
    // In a real app, you would use ai.chats.create()
    const prompt = `You are a helpful, professional school administration assistant for a Smart School Management System. 
    Answer the following question in Arabic clearly and concisely: ${message}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });
    
    return response.text || "لم أتمكن من فهم السؤال.";
  } catch (error) {
    console.error("Chat Error:", error);
    return "حدث خطأ في الاتصال بالخادم.";
  }
};
