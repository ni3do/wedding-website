import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'node:fs';
import path from 'node:path';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Persistent storage path:
//   - In production (Docker), mount a volume to /data and set RSVP_DATA_DIR=/data
//   - In development, defaults to ./data in the project root
const DATA_DIR = process.env.RSVP_DATA_DIR ?? path.join(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'rsvps.json');

type Attending = 'yes' | 'no';

interface RsvpEntry {
  id: string;
  submittedAt: string;
  name: string;
  attending: Attending;
  guests: number;
  email?: string;
  diet?: string;
  message?: string;
  ip?: string;
}

async function ensureStore(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.writeFile(DATA_FILE, '[]', 'utf8');
  }
}

async function readAll(): Promise<RsvpEntry[]> {
  await ensureStore();
  const raw = await fs.readFile(DATA_FILE, 'utf8');
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as RsvpEntry[]) : [];
  } catch {
    return [];
  }
}

async function append(entry: RsvpEntry): Promise<void> {
  const all = await readAll();
  all.push(entry);
  // Atomic-ish write: write to a temp file then rename
  const tmp = `${DATA_FILE}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(all, null, 2), 'utf8');
  await fs.rename(tmp, DATA_FILE);
}

function sanitizeString(input: unknown, max = 500): string {
  if (typeof input !== 'string') return '';
  return input.trim().slice(0, max);
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Record<string, unknown>;

    const name = sanitizeString(body.name, 120);
    const attendingRaw = sanitizeString(body.attending, 4).toLowerCase();
    const attending: Attending | null =
      attendingRaw === 'yes' ? 'yes' : attendingRaw === 'no' ? 'no' : null;
    const email = sanitizeString(body.email, 160);
    const diet = sanitizeString(body.diet, 600);
    const message = sanitizeString(body.message, 1200);
    const honeypot = sanitizeString(body.company, 200); // bot trap

    let guests = 1;
    if (typeof body.guests === 'number' && Number.isFinite(body.guests)) {
      guests = Math.max(0, Math.min(10, Math.round(body.guests)));
    } else if (typeof body.guests === 'string') {
      const parsed = parseInt(body.guests, 10);
      if (Number.isFinite(parsed)) guests = Math.max(0, Math.min(10, parsed));
    }

    if (honeypot) {
      // Silently accept — bot won't know
      return NextResponse.json({ ok: true });
    }

    if (!name || !attending) {
      return NextResponse.json(
        { ok: false, error: 'Bitte Name und Zusage/Absage ausfüllen.' },
        { status: 400 }
      );
    }

    const entry: RsvpEntry = {
      id: crypto.randomUUID(),
      submittedAt: new Date().toISOString(),
      name,
      attending,
      guests: attending === 'yes' ? Math.max(1, guests) : 0,
      ...(email && { email }),
      ...(diet && { diet }),
      ...(message && { message }),
      ip: req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? undefined,
    };

    await append(entry);

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[rsvp] write failed', err);
    return NextResponse.json(
      { ok: false, error: 'Speichern fehlgeschlagen. Bitte später erneut versuchen.' },
      { status: 500 }
    );
  }
}

// Token-gated read endpoint — fetch with:
//   curl -H "Authorization: Bearer $RSVP_ADMIN_TOKEN" https://.../api/rsvp
export async function GET(req: NextRequest) {
  const token = process.env.RSVP_ADMIN_TOKEN;
  if (!token) {
    return NextResponse.json({ ok: false, error: 'admin disabled' }, { status: 403 });
  }
  const header = req.headers.get('authorization') ?? '';
  const provided = header.startsWith('Bearer ') ? header.slice(7) : '';
  if (provided !== token) {
    return NextResponse.json({ ok: false, error: 'unauthorized' }, { status: 401 });
  }
  const all = await readAll();
  return NextResponse.json({ ok: true, count: all.length, entries: all });
}
