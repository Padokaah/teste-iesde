export const SITE_CONFIG = {
  glbPath: "./iesde-livros.glb",

  // Cores aplicadas aos materiais do GLB caso você ainda não tenha colocado texturas
  catalogColors: {
    Capa_Esq: "#1e2359",
    Capa_Centro: "#e1146b",
    Capa_Dir: "#61b82e",
  },

  // Texturas opcionais (descomente e aponte para suas imagens quando quiser aplicar capas/páginas)
  textures: {
    // Capa_Esq: "./assets/capa-anatomia.jpg",
    // Capa_Centro: "./assets/capa-educacao-especial.jpg",
    // Capa_Dir: "./assets/capa-educacao-ambiental.jpg",
    // Pagina_Esq: "./assets/pagina-esq.jpg",
    // Pagina_Dir: "./assets/pagina-dir.jpg",
    // Pagina_Folhear_1: "./assets/folha-1.jpg",
    // Pagina_Folhear_2: "./assets/folha-2.jpg",
  },

  steps: [
    {
      label: "1. Material Real",
      badge: "CATÁLOGO E ACERVO",
      title: "Material",
      highlight: "Real e Completo.",
      description:
        "Livros impressos produzidos para cada disciplina, com videoaulas e plataforma digital disponíveis desde o primeiro dia.",
      camera: { pos: [-0.08, 0.72, 0.78], target: [-0.08, 0.02, 0.0] },
      pageTurnProgress: 0.0,
      hotspot: {
        tag: "Acervo IESDE",
        title: "Exemplares reais do curso",
        text: "Obras organizadas por área do conhecimento e trilhas de pós-graduação.",
      },
    },
    {
      label: "2. Plano de Estudos",
      badge: "SEQUÊNCIA DIDÁTICA",
      title: "Plano de",
      highlight: "Estudos Guiado.",
      description:
        "O livro estrutura sua jornada capítulo a capítulo, na sequência certa para evoluir com segurança.",
      camera: { pos: [0.28, 0.56, 0.44], target: [0.28, 0.02, 0.0] },
      pageTurnProgress: 0.48,
      hotspot: {
        tag: "Organização",
        title: "Capítulo a capítulo",
        text: "Sumário progressivo que conecta teoria, prática e revisão.",
      },
    },
    {
      label: "3. Vídeo & Capítulo",
      badge: "FÁCIL DE ACOMPANHAR",
      title: "Texto e Vídeo",
      highlight: "Conectados.",
      description:
        "Cada capítulo do livro traz a aula em vídeo correspondente para assistir, aprofundar e revisar quando precisar.",
      camera: { pos: [0.34, 0.48, 0.36], target: [0.28, 0.02, 0.0] },
      pageTurnProgress: 1.0,
      hotspot: {
        tag: "Capítulo 1.3",
        title: "QR Code + Videoaula",
        text: "Acesso direto do livro impresso para o vídeo correspondente do tema.",
      },
    },
    {
      label: "4. Do Seu Jeito",
      badge: "FLEXIBILIDADE TOTAL",
      title: "Estude",
      highlight: "Do Seu Jeito.",
      description:
        "Aprenda lendo o livro físico, assistindo às videoaulas ou combinando os dois formatos para fixar melhor o conteúdo.",
      camera: { pos: [0.02, 0.68, 0.72], target: [0.0, 0.02, 0.0] },
      pageTurnProgress: 1.0,
      hotspot: {
        tag: "Híbrido",
        title: "Leitura + Plataforma",
        text: "Alterne entre papel, notebook e celular sem perder o fio do conteúdo.",
      },
    },
  ],
};
