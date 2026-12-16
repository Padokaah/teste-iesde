export const SITE_CONFIG = {
  // Ajuste para "./Untitled.glb" se o nome no repositório for Untitled.glb
  glbPath: "./Untitled.glb",

  catalogColors: {
    Capa_Esq: "#1e2359",
    Capa_Centro: "#e1146b",
    Capa_Dir: "#61b82e",
  },

  // Mapeia o clique em cada livro do catálogo para uma etapa/leitura do livro aberto
  bookActions: {
    Livro_Catalogo_1: {
      hoverText: "Material 01 · Clique para abrir e folhear",
      targetStep: 1,
    },
    Livro_Catalogo_2: {
      hoverText: "Material 02 · Clique para abrir e folhear",
      targetStep: 2,
    },
    Livro_Catalogo_3: {
      hoverText: "Material 03 · Clique para abrir e folhear",
      targetStep: 3,
    },
  },

  steps: [
    {
      label: "0. Nossos Materiais",
      badge: "CATÁLOGO · NOSSOS MATERIAIS",
      title: "Nossos",
      highlight: "Materiais.",
      description:
        "Livros impressos produzidos para cada disciplina, com videoaulas e plataforma digital disponíveis desde o primeiro dia.",
      hint: "Passe o mouse ou clique em um dos <strong>3 livros</strong> na cena para abrir e folhear.",
      showCatalog: true,
      camera: { pos: [-0.34, 0.34, 0.56], target: [-0.34, 0.02, 0.0] },
      pageTurnProgress: 0.0,
      hotspot: {
        tag: "Catálogo IESDE",
        title: "3 livros em destaque",
        text: "Clique em qualquer livro para transicionar para a visão do livro aberto.",
      },
    },
    {
      label: "1. Plano de Estudos",
      badge: "SEQUÊNCIA DIDÁTICA",
      title: "Plano de",
      highlight: "Estudos Guiado.",
      description:
        "O livro estrutura sua jornada capítulo a capítulo, na sequência certa para evoluir com segurança.",
      hint: "Folheando o capítulo · Use os botões para avançar ou voltar ao catálogo.",
      showCatalog: false,
      camera: { pos: [0.28, 0.42, 0.42], target: [0.28, 0.02, 0.0] },
      pageTurnProgress: 0.45,
      hotspot: {
        tag: "Organização",
        title: "Capítulo a capítulo",
        text: "Sumário progressivo que conecta teoria, prática e revisão.",
      },
    },
    {
      label: "2. Vídeo & Capítulo",
      badge: "FÁCIL DE ACOMPANHAR",
      title: "Texto e Vídeo",
      highlight: "Conectados.",
      description:
        "Cada capítulo do livro traz a aula em vídeo correspondente para assistir, aprofundar e revisar quando precisar.",
      hint: "Página virada · Conteúdo impresso integrado à videoaula.",
      showCatalog: false,
      camera: { pos: [0.32, 0.38, 0.36], target: [0.28, 0.02, 0.0] },
      pageTurnProgress: 1.0,
      hotspot: {
        tag: "Capítulo 1.3",
        title: "QR Code + Videoaula",
        text: "Acesso direto do livro impresso para o vídeo correspondente do tema.",
      },
    },
    {
      label: "3. Do Seu Jeito",
      badge: "FLEXIBILIDADE TOTAL",
      title: "Estude",
      highlight: "Do Seu Jeito.",
      description:
        "Aprenda lendo o livro físico, assistindo às videoaulas ou combinando os dois formatos para fixar melhor o conteúdo.",
      hint: "Aprendizado híbrido · Ritmo flexível do início ao fim do curso.",
      showCatalog: false,
      camera: { pos: [0.28, 0.46, 0.48], target: [0.28, 0.02, 0.0] },
      pageTurnProgress: 1.0,
      hotspot: {
        tag: "Híbrido",
        title: "Leitura + Plataforma",
        text: "Alterne entre papel, notebook e celular sem perder o fio do conteúdo.",
      },
    },
  ],
};
