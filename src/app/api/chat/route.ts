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

    const tools: any[] = [
      {
        type: "function",
        function: {
          name: "execute_command",
          description: "Execute a shell command on the Linux system to perform tasks or get information.",
          parameters: {
            type: "OBJECT",
            properties: {
              command: {
                type: "string",
                description: "The shell command to execute, e.g., 'ls -la' or 'uname -a'",
              },
            },
            required: ["command"],
          },
        },
      },
    ];

    const response = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: mentor.systemPrompt },
        ...messages
      ],
      tools: mentorId === "valen-assistant" ? tools : undefined,
      tool_choice: mentorId === "valen-assistant" ? "auto" : undefined,
      temperature: 0.7,
      max_tokens: 1024,
      stream: false,
    });

    const responseMessage = response.choices[0].message;

    return NextResponse.json({
      message: responseMessage.content,
      tool_calls: responseMessage.tool_calls
    });
  } catch (error: any) {
    console.error("Chat Error:", error);
    return NextResponse.json({ error: error.message || "Something went wrong" }, { status: 500 });
  }
}
