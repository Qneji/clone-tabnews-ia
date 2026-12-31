import { describe, it } from "vitest";

const BASE_URL = "http://localhost:3000";

describe("GET /api/v1/status sem expect", () => {
  it("acessa a rota sem validar o resultado", async () => {
    await fetch(`${BASE_URL}/api/v1/status`);
  });
});
