import { NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";

// TODO before launch: replace this file-based store with a real database and a
// privacy-compliant intake flow (consent record, data-retention policy, spam/
// bot protection). This is a functional placeholder, not production storage —
// on serverless hosts the filesystem is not guaranteed to persist between
// requests.
const DATA_FILE = path.join(process.cwd(), "data", "petition-signatures.json");

type Signature = {
  name: string;
  email: string;
  country: string;
  comment: string;
  createdAt: string;
};

async function readSignatures(): Promise<Signature[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(raw) as Signature[];
  } catch {
    return [];
  }
}

async function writeSignatures(signatures: Signature[]) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(signatures, null, 2), "utf-8");
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function GET() {
  const signatures = await readSignatures();
  return NextResponse.json({ count: signatures.length });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (
    !body ||
    typeof body.name !== "string" ||
    typeof body.country !== "string" ||
    typeof body.consent !== "boolean"
  ) {
    return NextResponse.json({ error: "invalid_payload" }, { status: 400 });
  }

  const name = body.name.trim().slice(0, 200);
  const country = body.country.trim().slice(0, 100);
  const email = typeof body.email === "string" ? body.email.trim().slice(0, 320) : "";
  const comment = typeof body.comment === "string" ? body.comment.trim().slice(0, 2000) : "";

  if (!name || !country || !body.consent || (email && !EMAIL_RE.test(email))) {
    return NextResponse.json({ error: "invalid_payload" }, { status: 400 });
  }

  const signatures = await readSignatures();
  signatures.push({ name, email, country, comment, createdAt: new Date().toISOString() });
  await writeSignatures(signatures);

  return NextResponse.json({ count: signatures.length }, { status: 201 });
}
