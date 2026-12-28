import { describe, expect, it } from "vitest";

const BASE_URL = "http://localhost:3000";

describe("Rotas da aplicação", () => {
  it('retorna 200 na home e mostra "Em Construção"', async () => {
    const response = await fetch(`${BASE_URL}/`);

    expect(response.status).toBe(200);
    await expect(response.text()).resolves.toContain("Em Construção");
  });

  it("retorna 404 em um endereço que não existe", async () => {
    const response = await fetch(`${BASE_URL}/endereco-que-nao-existe`);

    expect(response.status).toBe(404);
  });
});
