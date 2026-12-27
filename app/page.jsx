import Confetti from "./confetti";

const REVALIDATE_SECONDS = 300;
const TOTAL_CONTENTS_URL =
  "https://www.tabnews.com.br/api/v1/contents?page=1&per_page=1&strategy=new";

export const revalidate = 300;

async function getTotalContents() {
  try {
    const response = await fetch(TOTAL_CONTENTS_URL, {
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      return null;
    }

    const totalHeader = response.headers.get("x-pagination-total-rows");
    if (!totalHeader) {
      return null;
    }

    const total = Number(totalHeader);
    return Number.isFinite(total) ? total : null;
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
      <a
        href="https://www.tabnews.com.br"
        target="_blank"
        rel="noopener noreferrer"
      >
        Visitar o site oficial do TabNews
      </a>
    </main>
  );
}
