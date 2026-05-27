import { groq } from "@/lib/groq";
import { mentors } from "@/lib/mentors";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { goals, interests, ambitions } = await req.json();

    if (!process.env.GROQ_API_KEY) {
       console.warn("GROQ_API_KEY is missing, using fallback matching.");
       return NextResponse.json({ recommendedIds: mentors.slice(0, 3).map(m => m.id) });
    }

    const prompt = `Analyze this user's profile and recommend the top 3 best AI mentors from the available list.

    User Profile:
    - Goals: ${goals.join(", ")}
    - Interests: ${interests.join(", ")}
    - Ambitions: ${ambitions}

    Available Mentors:
    ${mentors.map(m => `- ${m.id}: ${m.name}, ${m.role}. ${m.personality}`).join("\n")}

    Respond ONLY with a JSON array of the mentor IDs, ordered by relevance. Example: ["marcus-aurelius", "sun-tzu", "marie-curie"]`;

    const response = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.1,
    });

    const content = response.choices[0].message.content || "[]";
    const match = content.match(/\[.*\]/);
    const recommendedIds = JSON.parse(match ? match[0] : "[]");

    return NextResponse.json({
      recommendedIds: recommendedIds.length > 0 ? recommendedIds : mentors.slice(0, 3).map(m => m.id)
    });
  } catch (error: unknown) {
    console.error("Matching Error:", error);
    return NextResponse.json({ recommendedIds: mentors.slice(0, 3).map(m => m.id) });
  }
}
