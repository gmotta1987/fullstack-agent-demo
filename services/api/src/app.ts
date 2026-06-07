import express, { type Express, type NextFunction, type Request, type Response } from "express";
import cors from "cors";
import helmet from "helmet";
import { notesRouter } from "./routes/notes.js";
import { healthRouter } from "./routes/health.js";
import type { NotesStore } from "./notes-store.js";

export interface AppOptions {
  store: NotesStore;
  /** Allowed browser origins for CORS. Defaults to reflecting none (same-origin). */
  corsOrigins?: string[];
}

/**
 * Build the Express app without binding a port, so tests can drive it with
 * supertest and `index.ts` can attach `.listen(...)`.
 */
export function createApp({ store, corsOrigins = [] }: AppOptions): Express {
  const app = express();

  app.disable("x-powered-by");
  app.use(helmet());
  app.use(
    cors({
      origin: corsOrigins.length > 0 ? corsOrigins : false,
    }),
  );
  app.use(express.json({ limit: "1mb" }));

  app.use("/", healthRouter(store));
  app.use("/api/notes", notesRouter(store));

  app.use((_req, res) => {
    res.status(404).json({ error: "not_found" });
  });

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    console.error("Unhandled error:", err);
    res.status(500).json({ error: "internal_error" });
  });

  return app;
}
