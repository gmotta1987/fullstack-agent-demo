import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import { createApp } from "../app.js";
import { InMemoryNotesStore } from "../notes-store.js";

function makeApp() {
  return createApp({ store: new InMemoryNotesStore(), corsOrigins: ["http://localhost:5173"] });
}

describe("health", () => {
  it("GET /healthz is always ok", async () => {
    const res = await request(makeApp()).get("/healthz");
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: "ok" });
  });

  it("GET /readyz reports ready when the store is reachable", async () => {
    const res = await request(makeApp()).get("/readyz");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ready");
  });
});

describe("notes CRUD", () => {
  let app: ReturnType<typeof makeApp>;

  beforeEach(() => {
    app = makeApp();
  });

  it("starts empty", async () => {
    const res = await request(app).get("/api/notes");
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  it("creates and lists a note", async () => {
    const create = await request(app).post("/api/notes").send({ title: "Hello", body: "world" });
    expect(create.status).toBe(201);
    expect(create.body).toMatchObject({ title: "Hello", body: "world" });
    expect(create.body.id).toBeTruthy();

    const list = await request(app).get("/api/notes");
    expect(list.body).toHaveLength(1);
    expect(list.body[0].title).toBe("Hello");
  });

  it("rejects an invalid payload with 400", async () => {
    const res = await request(app).post("/api/notes").send({ body: "no title" });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe("validation_error");
  });

  it("fetches a note by id and 404s for unknown ids", async () => {
    const created = await request(app).post("/api/notes").send({ title: "Find me" });
    const found = await request(app).get(`/api/notes/${created.body.id}`);
    expect(found.status).toBe(200);
    expect(found.body.title).toBe("Find me");

    const missing = await request(app).get("/api/notes/does-not-exist");
    expect(missing.status).toBe(404);
  });

  it("deletes a note", async () => {
    const created = await request(app).post("/api/notes").send({ title: "Delete me" });
    const del = await request(app).delete(`/api/notes/${created.body.id}`);
    expect(del.status).toBe(204);

    const after = await request(app).get("/api/notes");
    expect(after.body).toHaveLength(0);
  });
});
