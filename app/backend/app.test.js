const { describe, it, before, after, afterEach } = require("node:test");
const assert = require("node:assert/strict");
const mongoose = require("mongoose");
const app = require("./app");

let server;
let baseUrl;

const Item = mongoose.model("Item");
const originalFind = Item.find;

function setReadyState(state) {
  Object.defineProperty(mongoose.connection, "readyState", {
    configurable: true,
    get: () => state,
  });
}

describe("App and minimal frontend", () => {
  before(async () => {
    await new Promise((resolve) => {
      server = app.listen(0, "127.0.0.1", () => {
        const { port } = server.address();
        baseUrl = `http://127.0.0.1:${port}`;
        resolve();
      });
    });
  });

  after(async () => {
    await new Promise((resolve, reject) => {
      server.close((err) => (err ? reject(err) : resolve()));
    });
  });

  afterEach(() => {
    Item.find = originalFind;
    delete mongoose.connection.readyState;
  });

  it("GET / serves the minimal frontend HTML", async () => {
    const response = await fetch(`${baseUrl}/`);
    const html = await response.text();

    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type") || "", /text\/html/);
    assert.match(html, /Final DevOps App/);
    assert.match(html, /id="items-list"/);
  });

  it("serves static frontend CSS and JS assets", async () => {
    const [cssRes, jsRes] = await Promise.all([
      fetch(`${baseUrl}/styles.css`),
      fetch(`${baseUrl}/app.js`),
    ]);

    assert.equal(cssRes.status, 200);
    assert.match(cssRes.headers.get("content-type") || "", /text\/css/);

    assert.equal(jsRes.status, 200);
    assert.match(jsRes.headers.get("content-type") || "", /javascript/);
  });

  it("GET /health reports disconnected when database is not connected", async () => {
    const response = await fetch(`${baseUrl}/health`);
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.deepEqual(body, { status: "ok", database: "disconnected" });
  });

  it("GET /health reports connected when database readyState is 1", async () => {
    setReadyState(1);

    const response = await fetch(`${baseUrl}/health`);
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.deepEqual(body, { status: "ok", database: "connected" });
  });

  it("GET /items returns 503 when database is disconnected", async () => {
    const response = await fetch(`${baseUrl}/items`);
    const body = await response.json();

    assert.equal(response.status, 503);
    assert.deepEqual(body, { error: "Database not connected" });
  });

  it("GET /items returns items when database is connected", async () => {
    const mockItems = [
      { _id: "1", name: "First item", createdAt: "2026-12-10T10:00:00.000Z" },
    ];
    setReadyState(1);
    Item.find = () => ({
      sort: async () => mockItems,
    });

    const response = await fetch(`${baseUrl}/items`);
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.deepEqual(body, mockItems);
  });

  it("GET /items returns 500 when database query throws", async () => {
    setReadyState(1);
    Item.find = () => ({
      sort: async () => {
        throw new Error("Simulated query failure");
      },
    });

    const response = await fetch(`${baseUrl}/items`);
    const body = await response.json();

    assert.equal(response.status, 500);
    assert.deepEqual(body, { error: "Internal server error" });
  });
});
