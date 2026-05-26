import { exec } from "child_process";
import { NextRequest, NextResponse } from "next/server";
import { promisify } from "util";

const execPromise = promisify(exec);

// Whitelist of safe/common commands for this demo/context
const ALLOWED_COMMANDS = [
  "ls", "pwd", "date", "whoami", "uname", "df -h", "free -m",
  "uptime", "echo", "cat", "grep", "top -b -n 1"
];

export async function POST(req: NextRequest) {
  try {
    const { command } = await req.json();

    if (!command) {
      return NextResponse.json({ error: "No command provided" }, { status: 400 });
    }

    // Basic security check: ensure it matches an allowed command exactly (no chaining allowed)
    const isAllowed = ALLOWED_COMMANDS.some(cmd => {
      // Allow the command itself or the command with arguments, but prevent chaining
      if (command === cmd) return true;
      if (command.startsWith(cmd + " ")) {
        const remaining = command.slice(cmd.length);
        // Disallow common shell chaining characters
        return !/[;&|>]/.test(remaining);
      }
      return false;
    });

    if (!isAllowed) {
       return NextResponse.json({ error: "Command not permitted. Only specific whitelisted commands without chaining are allowed for security." }, { status: 403 });
    }

    const { stdout, stderr } = await execPromise(command);

    return NextResponse.json({
      output: stdout || stderr,
      success: !stderr
    });

  } catch (error: any) {
    console.error("Execution Error:", error);
    return NextResponse.json({
      error: error.message,
      output: error.stderr || error.stdout
    }, { status: 500 });
  }
}
