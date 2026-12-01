// Project metadata for the "Projetos" section.
// Add new projects here as they become ready to present — no need to touch the layout components.
export const FEATURED_PROJECT_IDS = [
  "fogo-cruzado-recife",
  "pedestrian-tracking-gnn",
  "action-recognition-wearables",
];

export const VISIBLE_PROJECT_IDS = [
  "korean-etl-llm",
  "fogo-cruzado-recife",
  "pedestrian-tracking-gnn",
  "action-recognition-wearables",
];

export const projects = [
  {
    id: "korean-etl-llm",
    image: new URL("../assets/illustrations/project-korean-etl.svg", import.meta.url).href,
    title: "Pipeline de Dados para Estudo de Coreano com IA",
    status: "Em desenvolvimento",
    summary:
      "Pipeline de dados que organiza provas oficiais do TOPIK (teste de proficiência em coreano) para gerar material de estudo e treinar um modelo de linguagem (LLM) capaz de criar novas questões de prova.",
    highlights: [
      "Arquitetura de dados em camadas (Bronze → Silver → Gold) com PySpark, separando dado bruto, dado estruturado e dado pronto para análise.",
      "Extração de texto de PDFs escaneados com um modelo de OCR (leitura óptica) baseado em deep learning.",
      "Uso de um modelo de linguagem local (LLM) para transformar o texto extraído em perguntas e respostas estruturadas.",
      "Testes automatizados para garantir a qualidade da limpeza dos dados.",
    ],
    skills: ["Engenharia de Dados", "PySpark", "OCR / Deep Learning", "LLMs", "LangChain"],
    links: [
      {
        id: "repository",
        label: "Ver repositório no GitHub",
        href: "https://github.com/isa-fernandes/korean-etl-llm",
      },
    ],
  },
  {
    id: "fogo-cruzado-recife",
    image: new URL("../assets/projects/fogo-cruzado-dashboard.png", import.meta.url).href,
    imageFit: "contain",
    title: "Mapeamento de Ocorrências com Arma de Fogo em Recife",
    status: "Em desenvolvimento",
    summary:
      "Análise exploratória de dados públicos do instituto Fogo Cruzado para entender padrões de ocorrências com arma de fogo em Recife: quando acontecem, em quais bairros se concentram e qual o principal motivo registrado.",
    highlights: [
      "Coleta automatizada de dados via API oficial, com tratamento de autenticação e paginação.",
      "Limpeza e padronização de endereços, datas e categorias para permitir comparações confiáveis.",
      "Visualização geográfica (mapas de calor) para identificar concentrações por bairro e por horário.",
      "Painel interativo publicado no Power BI para explorar os dados por período, bairro e tipo de ocorrência.",
    ],
    skills: ["Power BI", "Análise de Dados"],
    links: [
      {
        id: "dashboard",
        label: "Abrir painel no Power BI",
        href: "https://app.powerbi.com/view?r=eyJrIjoiNWMxM2M2NTMtYzkwNy00NDZhLTk4ZGEtNDQ2Y2VhMmM2MjEyIiwidCI6IjUyNzU0MWI1LTFjNTktNDkzOS04YTc4LTk0ZjdkNGY5YzBjZCJ9&nocache=1",
      },
    ],
  },
  {
    id: "skincare-sentiment",
    image: new URL("../assets/illustrations/project-skincare-nlp.svg", import.meta.url).href,
    title: "Análise de Sentimento em Reviews de Skincare Coreano",
    status: "Em desenvolvimento",
    summary:
      "Projeto de NLP (processamento de linguagem natural) para classificar avaliações de produtos de skincare coreano como positivas, neutras ou negativas, ajudando a entender a percepção real de quem usa os produtos.",
    highlights: [
      "Construção de um catálogo próprio de marcas e produtos coreanos, com deduplicação e IDs estáveis.",
      "Modelo de classificação de texto (TF-IDF + Regressão Logística) como linha de base.",
      "Validação cruzada estratificada para medir a capacidade do modelo de generalizar para novos dados.",
      "Rastreamento de experimentos e métricas com MLflow, para comparar versões do modelo de forma reprodutível.",
    ],
    skills: ["NLP", "Classificação de Texto", "MLflow", "Engenharia de Dados", "Web Scraping"],
    links: [],
  },
  {
    id: "pedestrian-tracking-gnn",
    image: new URL("../assets/projects/pedestrian-tracking-figure-4.png", import.meta.url).href,
    imageFit: "contain",
    imageAttribution: {
      credit:
        "de Andrade & Lima (2023), “Multi-Camera 3D Pedestrian Tracking Using Graph Neural Networks”, Figure 4",
      sourceUrl: "https://doi.org/10.5220/0011674700003417",
      license: "CC BY-NC-ND 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-nc-nd/4.0/",
    },
    title: "Pedestrian Tracking with GNNs",
    status: "Publicado no VISAPP 2023",
    summary:
      "Primeira autora no VISAPP 2023: rede neural em grafos (PyTorch) para rastreamento 3D de pedestres, dobrando a taxa de processamento de 20 para 40 fps.",
    highlights: [],
    skills: ["PyTorch", "Redes Neurais em Grafos", "Rastreamento 3D"],
    links: [
      {
        id: "paper",
        label: "Ler artigo",
        href: "https://www.scitepress.org/PublishedPapers/2023/116747/116747.pdf",
      },
      {
        id: "videos",
        label: "Ver vídeos de rastreamento",
        href: "https://drive.google.com/drive/folders/1yPbJ9UrzKJcvpgsaKJie2BLi57WCAo6U?usp=sharing",
      },
    ],
  },
  {
    id: "action-recognition-wearables",
    image: new URL("../assets/projects/action-recognition-figure-4.png", import.meta.url).href,
    imageFit: "contain",
    imageAttribution: {
      credit:
        "de Souza et al. (2023), “A Study on the Influence of Sensors in Frequency and Time Domains on Context Recognition”, Figure 4",
      sourceUrl: "https://doi.org/10.3390/s23125756",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    },
    title: "Action Recognition on Wearables",
    status: "Publicado em Sensors (2023)",
    summary:
      "Pesquisa com dados ExtraSensory: features de frequência de sensores IMU elevaram a acurácia balanceada de 73,75% para 86%, com inferência on-device em smartwatch. Coautora de artigo na revista Sensors (2023).",
    highlights: [],
    skills: ["IMU", "Reconhecimento de Atividades", "Machine Learning", "Edge AI"],
    links: [
      {
        id: "paper",
        label: "Ler artigo",
        href: "https://www.mdpi.com/1424-8220/23/12/5756",
      },
    ],
  },
];
