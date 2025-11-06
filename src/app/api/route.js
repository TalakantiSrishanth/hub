import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";
export async function POST(req) {
    const { prompt } = await req.json();
    const genAI = new GoogleGenerativeAI("AIzaSyAlH2owWaJC_nHeSF7eciI9yZNYbVxxx9w");
    const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });
    const promptText = `
You are a code generator.
Task: Generate JSX code for a component described as: "${prompt}"
You can use tailwing classnames.
Output the response as pure JSON only. 
Do not use Markdown, code blocks, or explanations.
The JSON should have this shape:
{
  "component": "<JSX code here as string>"
}
`;
    const result = await model.generateContent(promptText);
const text = result.response.text();
const code=JSON.parse(text);
return NextResponse.json({code});
}