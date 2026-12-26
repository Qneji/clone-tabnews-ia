import Confetti from "./confetti";

export const dynamic = "force-dynamic";

async function getTotalContents() {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?page=1&per_page=1&strategy=new",
      { cache: "no-store" },
    );

    if (!response.ok) {
      return null;
    }

    const total = response.headers.get("x-pagination-total-rows");
    return total ? Number(total) : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const total = await getTotalContents();

  return (
    <main>
      <Confetti />
      <h1>Em Construção</h1>
      <p>
        Estamos neste exato momento reconstruindo o tabnews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdo
        com valor concreto
      </p>
      <p className="total">
        {total !== null ? (
          <>
            <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos
            publicados no TabNews
          </>
        ) : (
          "Não foi possível carregar o total de conteúdos publicados no TabNews"
        )}
      </p>
      <a href="https://www.tabnews.com.br" target="_blank" rel="noopener noreferrer">
        Visitar o site oficial do TabNews
      </a>
    </main>
  );
}
