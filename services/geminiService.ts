
import { GoogleGenAI, Type } from "@google/genai";
import { Patient, AIInsight } from "../types";

// Always use const ai = new GoogleGenAI({apiKey: process.env.API_KEY});
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getPatientInsights(patient: Patient): Promise<AIInsight> {
  try {
    const prompt = `
      Analyze the medical profile of the following patient and provide medical insights for the physician.
      Patient Name: ${patient.name}
      Age: ${patient.age}
      Gender: ${patient.gender}
      Medical History: ${JSON.stringify(patient.history)}
      
      Provide a summary, actionable recommendations, and a risk level (Low, Moderate, High).
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            recommendations: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            riskLevel: { 
              type: Type.STRING,
              description: "One of: Low, Moderate, High"
            }
          },
          required: ["summary", "recommendations", "riskLevel"]
        }
      }
    });

    // The GenerateContentResponse object features a text property (not a method).
    const result = JSON.parse(response.text || '{}');
    return result as AIInsight;
  } catch (error) {
    console.error("Gemini AI Insight Error:", error);
    return {
      summary: "AI services are currently unavailable. Please check the patient's records manually.",
      recommendations: ["Review patient vitals", "Schedule routine follow-up"],
      riskLevel: "Low"
    };
  }
}
