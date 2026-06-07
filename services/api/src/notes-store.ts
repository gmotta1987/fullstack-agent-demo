import type { CreateNoteInput, Note } from "@app/contracts";
import type { PrismaClient } from "@prisma/client";

/**
 * Storage abstraction for notes. Two implementations:
 *  - {@link PrismaNotesStore} backs real runs (Postgres via Prisma).
 *  - {@link InMemoryNotesStore} keeps unit tests hermetic (no DB required).
 */
export interface NotesStore {
  list(): Promise<Note[]>;
  create(input: CreateNoteInput): Promise<Note>;
  get(id: string): Promise<Note | null>;
  remove(id: string): Promise<boolean>;
  /** Readiness probe — resolves when the backing store is reachable. */
  ping(): Promise<void>;
}

export class PrismaNotesStore implements NotesStore {
  constructor(private readonly prisma: PrismaClient) {}

  async list(): Promise<Note[]> {
    const rows = await this.prisma.note.findMany({ orderBy: { createdAt: "desc" } });
    return rows.map(serialize);
  }

  async create(input: CreateNoteInput): Promise<Note> {
    const row = await this.prisma.note.create({ data: input });
    return serialize(row);
  }

  async get(id: string): Promise<Note | null> {
    const row = await this.prisma.note.findUnique({ where: { id } });
    return row ? serialize(row) : null;
  }

  async remove(id: string): Promise<boolean> {
    try {
      await this.prisma.note.delete({ where: { id } });
      return true;
    } catch {
      return false;
    }
  }

  async ping(): Promise<void> {
    await this.prisma.$queryRaw`SELECT 1`;
  }
}

interface NoteRow {
  id: string;
  title: string;
  body: string;
  createdAt: Date;
}

function serialize(row: NoteRow): Note {
  return {
    id: row.id,
    title: row.title,
    body: row.body,
    createdAt: row.createdAt.toISOString(),
  };
}

/** In-memory store for unit tests. */
export class InMemoryNotesStore implements NotesStore {
  private notes: Note[] = [];
  private seq = 0;

  async list(): Promise<Note[]> {
    return [...this.notes].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  async create(input: CreateNoteInput): Promise<Note> {
    const note: Note = {
      id: `mem_${++this.seq}`,
      title: input.title,
      body: input.body,
      createdAt: new Date(Date.UTC(2026, 0, 1, 0, 0, this.seq)).toISOString(),
    };
    this.notes.push(note);
    return note;
  }

  async get(id: string): Promise<Note | null> {
    return this.notes.find((n) => n.id === id) ?? null;
  }

  async remove(id: string): Promise<boolean> {
    const before = this.notes.length;
    this.notes = this.notes.filter((n) => n.id !== id);
    return this.notes.length < before;
  }

  async ping(): Promise<void> {
    /* always ready */
  }
}
