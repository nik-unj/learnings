import { describe, it, mock, afterEach } from "node:test";
import assert from "node:assert/strict";
import {
  wait,
  loadJson,
  namesFromUsers,
  loadUserNames,
  loadJsonOrNull,
} from "./async.js";

afterEach(() => {
  mock.restoreAll();
});

describe("wait", () => {
  it("resolves with the value", async () => {
    const result = await wait(10, "done");
    assert.equal(result, "done");
  });
});

describe("loadJson", () => {
  it("returns parsed JSON", async () => {
    mock.method(globalThis, "fetch", async () => ({
      ok: true,
      status: 200,
      json: async () => ({ id: 1 }),
    }));
    assert.deepEqual(await loadJson("https://example.com"), { id: 1 });
  });

  it("throws when the response is not ok", async () => {
    mock.method(globalThis, "fetch", async () => ({
      ok: false,
      status: 404,
      json: async () => ({}),
    }));
    await assert.rejects(() => loadJson("https://example.com"), {
      message: "Request failed: 404",
    });
  });
});

describe("namesFromUsers", () => {
  it("returns names", () => {
    assert.deepEqual(
      namesFromUsers([{ name: "Asha" }, { name: "Ravi" }]),
      ["Asha", "Ravi"],
    );
  });
});

describe("loadUserNames", () => {
  it("loads names from the users API", async () => {
    mock.method(globalThis, "fetch", async (url) => {
      assert.equal(url, "https://jsonplaceholder.typicode.com/users");
      return {
        ok: true,
        status: 200,
        json: async () => [{ name: "Asha" }, { name: "Ravi" }],
      };
    });
    assert.deepEqual(await loadUserNames(), ["Asha", "Ravi"]);
  });
});

describe("loadJsonOrNull", () => {
  it("returns data on success", async () => {
    mock.method(globalThis, "fetch", async () => ({
      ok: true,
      status: 200,
      json: async () => ({ ok: true }),
    }));
    assert.deepEqual(await loadJsonOrNull("https://example.com"), { ok: true });
  });

  it("returns null on failure", async () => {
    mock.method(globalThis, "fetch", async () => ({
      ok: false,
      status: 500,
      json: async () => ({}),
    }));
    assert.equal(await loadJsonOrNull("https://example.com"), null);
  });
});
