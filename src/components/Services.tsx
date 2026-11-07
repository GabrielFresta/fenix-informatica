type Servico = {
  titulo: string;
  texto: string;
  link?: string; // destaque do Instagram (opcional)
};

const SERVICOS: Servico[] = [
  {
    titulo: "Troca de teclado",
    texto:
      "Teclas falhando ou líquido derramado? Trocamos o teclado do seu notebook.",
    link: "https://www.instagram.com/stories/highlights/17873347817643261/",
  },
  {
    titulo: "Troca de telas",
    texto:
      "Tela quebrada, manchada ou sem imagem. Substituição com acabamento limpo.",
    link: "https://www.instagram.com/stories/highlights/18284355874037017/",
  },
  {
    titulo: "Restaurações",
    texto:
      "Limpeza, troca de pasta térmica, formatação e reparos que devolvem o desempenho.",
    link: "https://www.instagram.com/stories/highlights/17910605831468842/",
  },
  {
    titulo: "Reconstrução",
    texto:
      "Recuperamos peças e carcaças danificadas para o equipamento voltar a funcionar.",
    link: "https://www.instagram.com/stories/highlights/17910605831468842/?hl=pt-br",
  },
  {
    titulo: "Montagem de PC",
    texto: "Montamos o computador com peças escolhidas para o seu uso.",
    link: "https://www.instagram.com/stories/highlights/18129099320491418/",
  },
  {
    titulo: "Videogames",
    texto: "Manutenção e reparo de consoles e controles.",
    link: "https://www.instagram.com/stories/highlights/18424443871157437/",
  },
  {
    titulo: "Impressoras",
    texto: "Revisão, limpeza e solução de falhas de impressão.",
    link: "https://www.instagram.com/stories/highlights/18102274757324835/?hl=pt-br",
  },
];

export default function Services() {
  return (
    <section id="servicos">
      <h2>Nossos serviços</h2>
      <div className="grid">
        {SERVICOS.map((s) => {
          const conteudo = (
            <>
              <h3>{s.titulo}</h3>
              <p>{s.texto}</p>
              {s.link && <span className="ver-video">Ver no Instagram →</span>}
            </>
          );

          return s.link ? (
            <a
              className="card card-link"
              key={s.titulo}
              href={s.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              {conteudo}
            </a>
          ) : (
            <div className="card" key={s.titulo}>
              {conteudo}
            </div>
          );
        })}
      </div>
    </section>
  );
}
