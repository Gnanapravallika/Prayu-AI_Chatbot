import { NextResponse } from 'next/server';

// Load the API Key securely from the environment variables.
// The key is ONLY available on the server side (in this file).
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent";

export async function POST(request) {
  if (!GEMINI_API_KEY) {
    return NextResponse.json({ error: "API Key not configured." }, { status: 500 });
  }

  try {
    const { contents, systemInstruction, tools } = await request.json();

    const payload = {
        contents,
        systemInstruction,
        tools,
    };

    const response = await fetch(`${API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
        // Forward any API errors back to the client
        const errorBody = await response.json();
        return NextResponse.json(errorBody, { status: response.status });
    }

    const result = await response.json();
    return NextResponse.json(result);

  } catch (error) {
    console.error("Server API Route Error:", error);
    return NextResponse.json({ error: "Internal server error during API call." }, { status: 500 });
  }
}
