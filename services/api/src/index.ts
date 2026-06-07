import { PrismaClient } from "@prisma/client";
import { createApp } from "./app.js";
import { PrismaNotesStore } from "./notes-store.js";

const PORT = Number(process.env.PORT ?? 3000);
const corsOrigins = (process.env.CORS_ORIGIN ?? "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

const prisma = new PrismaClient();
const app = createApp({ store: new PrismaNotesStore(prisma), corsOrigins });

const server = app.listen(PORT, () => {
  console.log(`api listening on :${PORT}`);
});

async function shutdown(signal: string) {
  console.log(`received ${signal}, shutting down`);
  server.close();
  await prisma.$disconnect();
  process.exit(0);
}

process.on("SIGTERM", () => void shutdown("SIGTERM"));
process.on("SIGINT", () => void shutdown("SIGINT"));
