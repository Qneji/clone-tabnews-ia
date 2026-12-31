import { getDatabaseStatus } from "../../../../infra/database";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const database = await getDatabaseStatus();

    return Response.json(
      {
        updated_at: new Date().toISOString(),
        dependencies: {
          database: {
            ...database,
            version: "PostgreSQL 0.0.0",
          },
        },
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      },
    );
  } catch (error) {
    console.error("Erro ao consultar o status do banco de dados:", error);

    return Response.json(
      { message: "Não foi possível consultar o status do banco de dados." },
      {
        status: 500,
        headers: {
          "Cache-Control": "no-store",
        },
      },
    );
  }
}
