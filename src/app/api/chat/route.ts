import { groq } from "@/lib/groq";
import { mentors } from "@/lib/mentors";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { messages, mentorId } = await req.json();

    const mentor = mentors.find(m => m.id === mentorId);

    if (!mentor) {
      return NextResponse.json({ error: "Mentor not found" }, { status: 404 });
    }

    const response = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: mentor.systemPrompt },
        ...messages
      ],
      temperature: 0.7,
      max_tokens: 1024,
      stream: false,
    });

    return NextResponse.json({
      message: response.choices[0].message.content
    });
  } catch (error: any) {
    console.error("Chat Error:", error);
    return NextResponse.json({ error: error.message || "Something went wrong" }, { status: 500 });
  }
}
