import { NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";

// TODO before launch: forward these to a real inbox/CRM instead of (or in
// addition to) file storage, and add spam protection.
const DATA_FILE = path.join(process.cwd(), "data", "contact-messages.json");

type ContactMessage = {
  name: string;
  email: string;
  message: string;
  createdAt: string;
};

async function readMessages(): Promise<ContactMessage[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(raw) as ContactMessage[];
  } catch {
    return [];
  }
}

async function writeMessages(messages: ContactMessage[]) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(messages, null, 2), "utf-8");
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (
    !body ||
    typeof body.name !== "string" ||
    typeof body.email !== "string" ||
    typeof body.message !== "string"
  ) {
    return NextResponse.json({ error: "invalid_payload" }, { status: 400 });
  }

  const name = body.name.trim().slice(0, 200);
  const email = body.email.trim().slice(0, 320);
  const message = body.message.trim().slice(0, 5000);

  if (!name || !EMAIL_RE.test(email) || !message) {
    return NextResponse.json({ error: "invalid_payload" }, { status: 400 });
  }

  const messages = await readMessages();
  messages.push({ name, email, message, createdAt: new Date().toISOString() });
  await writeMessages(messages);

  return NextResponse.json({ ok: true }, { status: 201 });
}
