import { GoogleGenAI, Type } from "@google/genai";
import { SheetData } from "../types";

const parseData = async (rawText: string): Promise<SheetData> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing. Please ensure the environment is configured correctly.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const systemInstruction = `
    You are an expert data analyst and spreadsheet formatting assistant.
    Your task is to analyze unstructured or semi-structured text and convert it into a clean, structured dataset suitable for a spreadsheet.

    1. Analyze the input text to identify the natural columns and data structure.
    2. Extract a suitable 'title' for this dataset.
    3. Generate a list of 'headers' (column names) that best represent the data.
    4. Extract 'rows' where each row is an array of strings corresponding strictly to the headers.
    5. Clean up the data: normalize formatting, fix typos, and preserve emojis if they convey meaning (like ratings).
    6. Ensure every row has the same number of items as the headers. If data is missing for a column, use an empty string.

    Input might be a list of products, a technical table, or messy notes. Adapt the columns to the content.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: rawText,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "A short descriptive title for the dataset" },
            headers: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "Column headers"
            },
            rows: {
              type: Type.ARRAY,
              items: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Row data corresponding to headers"
              },
              description: "List of rows"
            }
          },
          required: ["title", "headers", "rows"],
        },
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as SheetData;
    }
    
    throw new Error("No data returned from Gemini.");
  } catch (error) {
    console.error("Error parsing data:", error);
    throw error;
  }
};

export { parseData };