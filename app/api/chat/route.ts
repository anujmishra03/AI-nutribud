import { NextRequest, NextResponse } from 'next/server';
import Groq from 'groq-sdk'; // Or use OpenAI SDK if preferred

const groq = new Groq({
  apiKey: process.env.NEXT_PUBLIC_GROQ_API_KEY!,
});

export async function POST(req: NextRequest) {
  const { message } = await req.json();

  const chat = await groq.chat.completions.create({
    model: 'llama3-70b-8192',
    messages: [
      {
        role: 'system',
        content: 'You are a helpful AI that only answers questions related to health, food, fitness, and nutrition.',
      },
      { role: 'user', content: message },
    ],
  });

  const reply = chat.choices[0]?.message.content;

  return NextResponse.json({ reply });
}
