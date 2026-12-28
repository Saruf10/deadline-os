import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY ?? process.env.NEXT_PUBLIC_GEMINI_API_KEY,
});

export async function POST(req: Request) {
  const timeout = AbortSignal.timeout(25_000);
  try {
    const { prompt } = await req.json();

    const systemPrompt = `
You are Last Minute Saver AI.

The user describes their day naturally.

Convert it into a structured JSON schedule.

Return ONLY valid JSON.

{
  "summary":"",
  "risk":"Low",
  "productivityScore":95,
  "tasks":[
    {
      "title":"",
      "description":"",
      "startTime":"",
      "endTime":"",
      "priority":"Low",
      "estimatedDuration":60,
      "category":"",
      "fixed":false
    }
  ]
}

No markdown.

No explanation.

Only JSON.
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      config: {
        abortSignal: timeout,
        responseMimeType: "application/json",
        thinkingConfig: { thinkingBudget: 0 },
      },
      contents: `${systemPrompt}

${prompt}`,
    });

    return NextResponse.json({
      result: response.text,
    });
  } catch (error) {
    if (timeout.aborted) {
      return NextResponse.json(
        { error: "Gemini took too long to respond. Please try again." },
        { status: 504 }
      );
    }
    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to generate schedule.",
      },
      {
        status: 500,
      }
    );
  }
}
