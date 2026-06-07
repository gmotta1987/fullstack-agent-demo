import { Router } from "express";
import type { NotesStore } from "../notes-store.js";

/**
 * Health endpoints for container orchestration / Cloud Run probes.
 *  - GET /healthz : liveness — always 200 if the process is up.
 *  - GET /readyz  : readiness — 200 only when the data store is reachable.
 */
export function healthRouter(store: NotesStore): Router {
  const router = Router();

  router.get("/healthz", (_req, res) => {
    res.json({ status: "ok" });
  });

  router.get("/readyz", async (_req, res) => {
    try {
      await store.ping();
      res.json({ status: "ready" });
    } catch {
      res.status(503).json({ status: "unavailable" });
    }
  });

  return router;
}
