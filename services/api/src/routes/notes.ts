import { Router } from "express";
import { CreateNoteSchema } from "@app/contracts";
import type { NotesStore } from "../notes-store.js";

/** CRUD routes for `/api/notes`, validated against the shared contract. */
export function notesRouter(store: NotesStore): Router {
  const router = Router();

  router.get("/", async (_req, res, next) => {
    try {
      res.json(await store.list());
    } catch (err) {
      next(err);
    }
  });

  router.post("/", async (req, res, next) => {
    try {
      const parsed = CreateNoteSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "validation_error", details: parsed.error.flatten() });
      }
      const note = await store.create(parsed.data);
      res.status(201).json(note);
    } catch (err) {
      next(err);
    }
  });

  router.get("/:id", async (req, res, next) => {
    try {
      const note = await store.get(req.params.id);
      if (!note) return res.status(404).json({ error: "not_found" });
      res.json(note);
    } catch (err) {
      next(err);
    }
  });

  router.delete("/:id", async (req, res, next) => {
    try {
      const ok = await store.remove(req.params.id);
      if (!ok) return res.status(404).json({ error: "not_found" });
      res.status(204).end();
    } catch (err) {
      next(err);
    }
  });

  return router;
}
