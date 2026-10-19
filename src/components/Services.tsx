const SERVICOS = [
  {
    titulo: "Troca de teclado",
    texto:
      "Teclas falhando ou líquido derramado? Trocamos o teclado do seu notebook.",
  },
  {
    titulo: "Troca de telas",
    texto:
      "Tela quebrada, manchada ou sem imagem. Substituição com acabamento limpo.",
  },
  {
    titulo: "Restaurações",
    texto:
      "Limpeza, troca de pasta térmica, formatação e reparos que devolvem o desempenho.",
  },
  {
    titulo: "Reconstrução",
    texto:
      "Recuperamos peças e carcaças danificadas para o equipamento voltar a funcionar.",
  },
  {
    titulo: "Videogames",
    texto: "Manutenção e reparo de consoles e controles.",
  },
  {
    titulo: "Impressoras",
    texto: "Revisão, limpeza e solução de falhas de impressão.",
  },
];

export default function Services() {
  return (
    <section id="servicos">
      <h2>O que a gente conserta</h2>
      <div className="grid">
        {SERVICOS.map((s) => (
          <div className="card" key={s.titulo}>
            <h3>{s.titulo}</h3>
            <p>{s.texto}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
