import { z } from "zod";

/**
 * Shared API contract for the `Note` resource.
 *
 * This package is the single source of truth consumed by both `@app/api`
 * (request validation + response typing) and `@app/web` (client typing).
 * Keeping it here is what satisfies the AGENTS.md guardrail "keep frontend and
 * backend contracts in sync".
 */

export const NoteSchema = z.object({
  id: z.string(),
  title: z.string(),
  body: z.string(),
  createdAt: z.string(), // ISO-8601 (serialized over JSON)
});

export type Note = z.infer<typeof NoteSchema>;

/** Payload accepted by `POST /api/notes`. */
export const CreateNoteSchema = z.object({
  title: z.string().min(1, "title is required").max(200),
  body: z.string().max(10_000).default(""),
});

export type CreateNoteInput = z.infer<typeof CreateNoteSchema>;

export const NoteListSchema = z.array(NoteSchema);
