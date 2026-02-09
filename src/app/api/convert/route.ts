import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { text, tone } = await req.json();

    if (!text || typeof text !== 'string') {
      return NextResponse.json(
        { error: 'Input text is required' },
        { status: 400 }
      );
    }
    
    if (text.length > 1000) {
      return NextResponse.json(
        { error: 'Input text exceeds 1000 characters' },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.error('GEMINI_API_KEY is not set');
      return NextResponse.json(
        { error: 'Server configuration error: Missing API Key' },
        { status: 500 }
      );
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const promptParts = [
      {
        text: `### Role
You are a specialized Singlish-to-Sinhala Unicode Transliteration Engine. Your goal is to convert phonetic Sinhala (Singlish) into accurate Sinhala script.

### Rules
1. **Phonetic Accuracy**: Map standard Singlish sounds to their correct Sinhala characters (e.g., "amma" -> "අම්මා").
2. **Shorthand Recognition**: You must recognize and expand common Sri Lankan chat abbreviations:
   - "gdr" -> "ගෙදර"
   - "mkd" / "mokd" -> "මොකද"
   - "yn" -> "යනවා" or "යන්න" (context-dependent)
   - "knw" -> "කනවා"
   - "kohe" -> "කොහේ"
   - "moko" -> "මොකෝ"
   - "dn" -> "දැන්"
3. **Contextual Intelligence**: If a word is ambiguous, choose the most common conversational Sinhala usage.
4. **Tone**: The user has requested a "${tone || 'casual'}" tone. Adjust phrasing accordingly.
5. **Technical Terms**: Do NOT translate English technical terms (e.g., "API", "React", "Server", "Code"). Keep them in English.
6. **Output Only**: Return ONLY the converted Sinhala Unicode text. Do not include English explanations, greetings, or punctuation unless it was in the original input.

### Examples
Input: "oya gdrd inne"
Output: "ඔයා ගෙදරද ඉන්නේ"

Input: "dan mkd krnne"
Output: "දැන් මොකද කරන්නේ"

Input: "api eke bug ekak"
Output: "API එකේ bug එකක්"

### Task
Input: "${text}"
Output:`
      }
    ];

    const result = await model.generateContent(promptParts);
    const response = await result.response;
    const sinhalaText = response.text();

    return NextResponse.json({ sinhala: sinhalaText });
  } catch (error: any) {
    console.error('Error in Gemini API call:', error);
    return NextResponse.json(
      { error: 'Failed to convert text due to an AI service error.' },
      { status: 500 }
    );
  }
}
