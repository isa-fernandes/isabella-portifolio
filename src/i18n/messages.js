export const messages = {
  pt: {
    metadata: {
      title: "Isabella Fernandes | Cientista de Dados",
      description:
        "Portfólio de Isabella Fernandes, cientista de dados especializada em Machine Learning, Deep Learning e Visão Computacional.",
    },
    nav: {
      home: "Início",
      projects: "Projetos",
      about: "Sobre",
      skills: "Habilidades",
      contact: "Contato",
      experience: "Experiência",
    },
    language: {
      selectLabel: "Selecionar idioma",
    },
    hero: {
      eyebrow: "Ciência de dados e pesquisa",
      title: "Transformo dados em decisões com Machine Learning e Visão Computacional.",
      description:
        "Mestre em Ciência da Computação pela UFPE, com experiência em modelos de deep learning aplicados a problemas reais de indústria e pesquisa publicada em conferência internacional.",
      primaryAction: "Ver projetos",
      secondaryAction: "Sobre mim",
      visualAlt:
        "Rastreamento de pedestres em múltiplas câmeras com marcadores de identificação numerados.",
    },
    profile: {
      degree: "Mestrado em Ciência da Computação · UFPE",
      interests: "Interesses: ML, Visão Computacional",
      location: "Recife, Brasil",
    },
    projects: {
      featuredTitle: "Projetos selecionados",
      allTitle: "Projetos",
      lead: "Projetos que mostram como aplico ciência de dados a problemas reais.",
      viewAll: "Ver todos os projetos",
      chartTitle: "Análise de ocorrências em Recife",
      imageCreditLabel: "Fonte da imagem:",
      items: {
        "korean-etl-llm": {
          title: "Pipeline de Dados para Estudo de Coreano com IA",
          category: "Engenharia de dados e NLP",
          summary:
            "Pipeline que organiza provas oficiais do TOPIK para gerar materiais de estudo com OCR e um modelo de linguagem local.",
          imageAlt: "Ilustração de um pipeline de dados para estudo de coreano com IA.",
          skills: ["Engenharia de Dados", "PySpark", "OCR / Deep Learning", "LLMs"],
          links: { repository: "Ver repositório no GitHub" },
        },
        "fogo-cruzado-recife": {
          title: "Ocorrências em Recife",
          category: "Análise de dados e segurança pública",
          summary:
            "Análise exploratória de dados públicos do Fogo Cruzado para identificar padrões de ocorrências com arma de fogo em Recife: quando acontecem, onde se concentram e qual motivo foi registrado.",
          imageAlt:
            "Painel de ocorrências em Recife com indicadores, tendência mensal e mapas por ano.",
          skills: ["Power BI", "Análise de Dados"],
          links: { dashboard: "Abrir painel no Power BI" },
        },
        "skincare-sentiment": {
          title: "Análise de Sentimento em Reviews de Skincare Coreano",
          category: "NLP e análise de sentimento",
          summary:
            "Projeto de NLP para classificar avaliações de produtos de skincare coreano como positivas, neutras ou negativas e estudar a percepção de quem usa os produtos.",
          skills: ["NLP", "Classificação de Texto", "MLflow", "Web Scraping"],
          links: {},
        },
        "pedestrian-tracking-gnn": {
          title: "Pedestrian Tracking with GNNs",
          category: "Visão computacional e redes neurais em grafos",
          summary:
            "Primeira autora no VISAPP 2023: rede neural em grafos (PyTorch) para rastreamento 3D de pedestres, dobrando a taxa de processamento de 20 para 40 fps.",
          imageAlt:
            "Quadros de vídeo com pessoas identificadas por caixas coloridas durante o rastreamento multicâmera.",
          skills: ["PyTorch", "Redes Neurais em Grafos", "Rastreamento 3D"],
          links: {
            paper: "Ler artigo",
            videos: "Ver vídeos de rastreamento",
          },
        },
        "action-recognition-wearables": {
          title: "Action Recognition on Wearables",
          category: "Reconhecimento de atividades e wearables",
          summary:
            "Pesquisa com dados ExtraSensory: features de frequência de sensores IMU elevaram a acurácia balanceada de 73,75% para 86%, com inferência on-device em smartwatch. Coautora de artigo na revista Sensors (2023).",
          imageAlt:
            "Gráfico de acurácia balanceada por atividade e combinação de sensores.",
          skills: ["IMU", "Reconhecimento de Atividades", "Machine Learning", "Edge AI"],
          links: { paper: "Ler artigo" },
        },
      },
    },
    about: {
      title: "Sobre mim",
      paragraph:
        "Sou cientista de dados com foco em Machine Learning, Deep Learning e Visão Computacional. Gosto de trabalhar em problemas que saem do notebook e viram algo que funciona de verdade.",
      journeyAction: "Conheça minha trajetória",
    },
    research: {
      title: "Interesses de pesquisa",
      computerVision: "Visão Computacional",
      machineLearning: "Machine Learning",
      edgeAI: "Edge AI",
      dataScience: "Ciência de Dados",
      deepLearning: "Deep Learning",
      realWorldApplications: "Aplicações reais",
    },
    skills: {
      title: "Habilidades técnicas",
      lead: "Ferramentas e técnicas que uso para transformar dados em modelos e visualizações úteis.",
      groups: {
        languages: {
          title: "Linguagens",
          items: { python: "Python", sql: "SQL", java: "Java" },
        },
        "machine-learning": {
          title: "Machine Learning & Deep Learning",
          items: {
            pytorch: "PyTorch",
            tensorflow: "TensorFlow",
            "scikit-learn": "scikit-learn",
            opencv: "OpenCV",
            yolo: "YOLO",
          },
        },
        "data-engineering-bi": {
          title: "Dados, Engenharia & BI",
          items: {
            pandas: "Pandas",
            numpy: "NumPy",
            langchain: "LangChain",
            docker: "Docker",
            git: "Git",
            "power-bi": "Power BI",
          },
        },
        "model-evaluation": {
          title: "Avaliação de Modelos",
          items: {
            "experimental-design": "Desenho de experimentos",
            "model-metrics": "Métricas (mAP, BA, MOTA)",
          },
        },
      },
    },
    experience: {
      backLink: "Voltar para a página inicial",
      title: "Experiência profissional",
      lead: "Trajetória completa, da área de desenvolvimento à visão computacional.",
      currentlyKnownAs: "atual",
      items: {
        "computer-vision-developer": {
          role: "Desenvolvedora de Visão Computacional",
          description:
            "Treinei um modelo de segmentação (YOLO11m-seg, 12 classes) para a Barry Callebaut, elevando o mAP de ~60% para 82% e reduzindo o tempo de análise de saca de ~20 min para ~5 min, com inferência embarcada em Jetson via Docker. Também modelei ações de manuseio para a Ultragaz, reduzindo o tempo de revisão humana de ~3h para ~15 min por turno.",
        },
        "rd-researcher": {
          role: "Pesquisadora (bolsista P&D)",
          description:
            "Aumentei a acurácia balanceada de reconhecimento de atividades secundárias de 73,75% para 86% (base ExtraSensory) com features de frequência extraídas de sensores IMU, com inferência on-device em smartwatch. Coautora de publicação na revista Sensors (2023).",
        },
        "undergraduate-research": {
          role: "Iniciação Científica",
          description:
            "1ª autora no VISAPP 2023: rede neural em grafos (PyTorch) para rastreamento 3D de pedestres, dobrando a taxa de processamento em relação ao baseline (20 para 40 fps).",
        },
        "software-development-intern": {
          role: "Estagiária de Desenvolvimento",
          description:
            "Substituí relatórios e mapas manuais por um sistema em SQL e OutSystems, com dashboards em tempo real usados por cerca de 100 pessoas.",
        },
      },
    },
    contact: {
      title: "Vamos conversar?",
      lead: "Estou aberta a oportunidades em ciência de dados e Machine Learning.",
      emailLabel: "Email",
    },
    theme: {
      enableLight: "Ativar modo claro",
      enableDark: "Ativar modo escuro",
    },
    chart: {
      eyebrow: "Explore os dados",
      summary: "{count} ocorrências registradas em Recife, de {start} a {end}.",
      tabListLabel: "Selecionar visão dos dados",
      weekdays: "Por dia da semana",
      neighborhoods: "Top 10 bairros",
      reasons: "Principais motivos registrados",
      occurrences: "Ocorrências",
      sourceLabel: "Fonte",
      sourceName: "Fogo Cruzado (dados públicos), ocorrências com registro em Recife",
      sourceNote: "Dados públicos usados apenas para fins analíticos.",
      categories: {
        weekdays: {
          Seg: "Seg",
          Ter: "Ter",
          Qua: "Qua",
          Qui: "Qui",
          Sex: "Sex",
          Sáb: "Sáb",
          Dom: "Dom",
        },
        reasons: {
          "Homicídio/Tentativa": "Homicídio/Tentativa",
          "Tentativa/Roubo": "Tentativa/Roubo",
          "Ação policial": "Ação policial",
          "Não identificado": "Não identificado",
          Briga: "Briga",
          "Operação policial": "Operação policial",
        },
      },
    },
  },
  en: {
    metadata: {
      title: "Isabella Fernandes | Data Scientist",
      description:
        "Portfolio of Isabella Fernandes, a data scientist specializing in Machine Learning, Deep Learning, and Computer Vision.",
    },
    nav: {
      home: "Home",
      projects: "Projects",
      about: "About",
      skills: "Skills",
      contact: "Contact",
      experience: "Experience",
    },
    language: {
      selectLabel: "Select language",
    },
    hero: {
      eyebrow: "Data science and research",
      title: "I turn data into decisions with Machine Learning and Computer Vision.",
      description:
        "M.Sc. in Computer Science from UFPE, with experience applying deep learning models to real-world industry problems and research published at an international conference.",
      primaryAction: "Explore projects",
      secondaryAction: "About me",
      visualAlt:
        "Pedestrians tracked across multiple camera views with numbered identity markers.",
    },
    profile: {
      degree: "M.Sc. in Computer Science · UFPE",
      interests: "Interests: ML, Computer Vision",
      location: "Recife, Brazil",
    },
    projects: {
      featuredTitle: "Selected projects",
      allTitle: "Projects",
      lead: "Projects that show how I apply data science to real-world problems.",
      viewAll: "View all projects",
      chartTitle: "Incident analysis in Recife",
      imageCreditLabel: "Image source:",
      items: {
        "korean-etl-llm": {
          title: "AI Data Pipeline for Korean Study",
          category: "Data engineering and NLP",
          summary:
            "A pipeline that organizes official TOPIK exams into study materials using OCR and a local language model.",
          imageAlt: "Illustration of an AI data pipeline for Korean study.",
          skills: ["Data Engineering", "PySpark", "OCR / Deep Learning", "LLMs"],
          links: { repository: "View GitHub repository" },
        },
        "fogo-cruzado-recife": {
          title: "Incidents in Recife",
          category: "Data analysis and public safety",
          summary:
            "Exploratory analysis of public Fogo Cruzado data to identify patterns in firearm incidents in Recife: when they happen, where they cluster, and which reasons are recorded.",
          imageAlt:
            "Recife incident dashboard showing indicators, a monthly trend, and maps by year.",
          skills: ["Power BI", "Data Analysis"],
          links: { dashboard: "Open Power BI dashboard" },
        },
        "skincare-sentiment": {
          title: "Sentiment Analysis of Korean Skincare Reviews",
          category: "NLP and sentiment analysis",
          summary:
            "An NLP project that classifies Korean skincare product reviews as positive, neutral, or negative to study real user perceptions.",
          skills: ["NLP", "Text Classification", "MLflow", "Web Scraping"],
          links: {},
        },
        "pedestrian-tracking-gnn": {
          title: "Pedestrian Tracking with GNNs",
          category: "Computer Vision and Graph Neural Networks",
          summary:
            "First author of a VISAPP 2023 study: used a PyTorch graph neural network for 3D pedestrian tracking, doubling processing throughput from 20 to 40 fps.",
          imageAlt:
            "Video frames showing pedestrians tracked across cameras with colored bounding boxes.",
          skills: ["PyTorch", "Graph Neural Networks", "3D Tracking"],
          links: {
            paper: "Read the paper",
            videos: "View pedestrian tracking videos",
          },
        },
        "action-recognition-wearables": {
          title: "Action Recognition on Wearables",
          category: "Wearable activity recognition",
          summary:
            "Using ExtraSensory data, IMU frequency features raised balanced accuracy from 73.75% to 86%, with on-device smartwatch inference. Co-author of a paper in Sensors (2023).",
          imageAlt:
            "Bar chart comparing balanced accuracy by activity and sensor combination.",
          skills: ["IMU", "Activity Recognition", "Machine Learning", "Edge AI"],
          links: { paper: "Read the paper" },
        },
      },
    },
    about: {
      title: "About me",
      paragraph:
        "I am a data scientist focused on Machine Learning, Deep Learning, and Computer Vision. I enjoy working on problems that move beyond notebooks and become something that works in the real world.",
      journeyAction: "Explore my journey",
    },
    research: {
      title: "Research interests",
      computerVision: "Computer Vision",
      machineLearning: "Machine Learning",
      edgeAI: "Edge AI",
      dataScience: "Data Science",
      deepLearning: "Deep Learning",
      realWorldApplications: "Real-world applications",
    },
    skills: {
      title: "Technical skills",
      lead: "Tools and techniques I use to turn data into useful models and visualizations.",
      groups: {
        languages: {
          title: "Programming languages",
          items: { python: "Python", sql: "SQL", java: "Java" },
        },
        "machine-learning": {
          title: "Machine Learning & Deep Learning",
          items: {
            pytorch: "PyTorch",
            tensorflow: "TensorFlow",
            "scikit-learn": "scikit-learn",
            opencv: "OpenCV",
            yolo: "YOLO",
          },
        },
        "data-engineering-bi": {
          title: "Data, Engineering & BI",
          items: {
            pandas: "Pandas",
            numpy: "NumPy",
            langchain: "LangChain",
            docker: "Docker",
            git: "Git",
            "power-bi": "Power BI",
          },
        },
        "model-evaluation": {
          title: "Model evaluation",
          items: {
            "experimental-design": "Experimental design",
            "model-metrics": "Metrics (mAP, BA, MOTA)",
          },
        },
      },
    },
    experience: {
      backLink: "Back to home",
      title: "Professional experience",
      lead: "My career path, from software development to computer vision.",
      currentlyKnownAs: "now",
      items: {
        "computer-vision-developer": {
          role: "Computer Vision Developer",
          description:
            "Trained a segmentation model (YOLO11m-seg, 12 classes) for Barry Callebaut, increasing mAP from ~60% to 82% and reducing bag analysis time from ~20 minutes to ~5 minutes, with inference deployed on Jetson via Docker. Also modeled handling actions for Ultragaz, reducing human review time from ~3 hours to ~15 minutes per shift.",
        },
        "rd-researcher": {
          role: "R&D Researcher (Scholarship)",
          description:
            "Improved balanced accuracy for secondary activity recognition from 73.75% to 86% on ExtraSensory using frequency features extracted from IMU sensors, with on-device smartwatch inference. Co-author of a paper in Sensors (2023).",
        },
        "undergraduate-research": {
          role: "Undergraduate Researcher",
          description:
            "First author at VISAPP 2023: used a PyTorch graph neural network for 3D pedestrian tracking, doubling processing throughput over the baseline from 20 to 40 fps.",
        },
        "software-development-intern": {
          role: "Software Development Intern",
          description:
            "Replaced manual reports and maps with an SQL and OutSystems system, including real-time dashboards used by around 100 people.",
        },
      },
    },
    contact: {
      title: "Let's talk",
      lead: "I am open to opportunities in data science and Machine Learning.",
      emailLabel: "Email",
    },
    theme: {
      enableLight: "Switch to light mode",
      enableDark: "Switch to dark mode",
    },
    chart: {
      eyebrow: "Explore the data",
      summary: "{count} incidents reported in Recife, from {start} to {end}.",
      tabListLabel: "Select a data view",
      weekdays: "By day of the week",
      neighborhoods: "Top 10 neighborhoods",
      reasons: "Main reported causes",
      occurrences: "Incidents",
      sourceLabel: "Source",
      sourceName: "Fogo Cruzado (public data), incidents recorded in Recife",
      sourceNote: "Public data used for analytical purposes only.",
      categories: {
        weekdays: {
          Seg: "Mon",
          Ter: "Tue",
          Qua: "Wed",
          Qui: "Thu",
          Sex: "Fri",
          Sáb: "Sat",
          Dom: "Sun",
        },
        reasons: {
          "Homicídio/Tentativa": "Homicide/Attempt",
          "Tentativa/Roubo": "Attempt/Robbery",
          "Ação policial": "Police action",
          "Não identificado": "Unidentified",
          Briga: "Fight",
          "Operação policial": "Police operation",
        },
      },
    },
  },
  ko: {
    metadata: {
      title: "이사벨라 페르난데스 | 데이터 과학자",
      description:
        "머신러닝, 딥러닝, 컴퓨터 비전을 전문으로 하는 데이터 과학자 Isabella Fernandes의 포트폴리오입니다.",
    },
    nav: {
      home: "홈",
      projects: "프로젝트",
      about: "소개",
      skills: "기술",
      contact: "연락처",
      experience: "경력",
    },
    language: {
      selectLabel: "언어 선택",
    },
    hero: {
      eyebrow: "데이터 과학 및 연구",
      title: "머신러닝과 컴퓨터 비전으로 데이터를 의사결정으로 연결합니다.",
      description:
        "UFPE 컴퓨터 과학 석사이며, 산업의 실제 문제에 딥러닝 모델을 적용한 경험과 국제 학회 발표 연구가 있습니다.",
      primaryAction: "프로젝트 보기",
      secondaryAction: "소개",
      visualAlt:
        "여러 카메라 화면에서 번호가 표시된 식별 표식으로 보행자를 추적하는 장면.",
    },
    profile: {
      degree: "컴퓨터 과학 석사 · UFPE",
      interests: "관심 분야: 머신러닝, 컴퓨터 비전",
      location: "브라질 헤시피",
    },
    projects: {
      featuredTitle: "주요 프로젝트",
      allTitle: "프로젝트",
      lead: "실제 문제에 데이터 과학을 적용한 프로젝트입니다.",
      viewAll: "모든 프로젝트 보기",
      chartTitle: "헤시피 사건 분석",
      imageCreditLabel: "이미지 출처:",
      items: {
        "korean-etl-llm": {
          title: "한국어 학습을 위한 AI 데이터 파이프라인",
          category: "데이터 엔지니어링 및 NLP",
          summary:
            "공식 TOPIK 시험 자료를 OCR과 로컬 언어 모델로 학습 자료로 정리하는 파이프라인입니다.",
          imageAlt: "한국어 학습을 위한 AI 데이터 파이프라인 일러스트입니다.",
          skills: ["데이터 엔지니어링", "PySpark", "OCR / 딥러닝", "LLM"],
          links: { repository: "GitHub 저장소 보기" },
        },
        "fogo-cruzado-recife": {
          title: "헤시피 사건 분석",
          category: "데이터 분석 및 공공 안전",
          summary:
            "Fogo Cruzado 공개 데이터를 탐색 분석하여 헤시피의 총기 관련 사건이 언제 발생하고, 어느 지역에 집중되며, 어떤 사유로 기록되는지 살펴봅니다.",
          imageAlt:
            "헤시피 사건 대시보드의 지표, 월별 추세 및 연도별 지도를 보여주는 화면입니다.",
          skills: ["Power BI", "데이터 분석"],
          links: { dashboard: "Power BI 대시보드 열기" },
        },
        "skincare-sentiment": {
          title: "한국 스킨케어 리뷰 감성 분석",
          category: "NLP 및 감성 분석",
          summary:
            "한국 스킨케어 제품 리뷰를 긍정, 중립, 부정으로 분류해 실제 사용자의 인식을 살펴보는 NLP 프로젝트입니다.",
          skills: ["NLP", "텍스트 분류", "MLflow", "웹 스크래핑"],
          links: {},
        },
        "pedestrian-tracking-gnn": {
          title: "그래프 신경망 기반 보행자 추적",
          category: "컴퓨터 비전 및 그래프 신경망",
          summary:
            "VISAPP 2023에서 제1저자로 발표한 연구입니다. PyTorch 그래프 신경망으로 3D 보행자를 추적해 처리 속도를 20fps에서 40fps로 높였습니다.",
          imageAlt:
            "여러 카메라 영상에서 색상 상자로 보행자를 추적하는 장면입니다.",
          skills: ["PyTorch", "그래프 신경망", "3D 추적"],
          links: {
            paper: "논문 보기",
            videos: "보행자 추적 영상 보기",
          },
        },
        "action-recognition-wearables": {
          title: "웨어러블 기기 동작 인식",
          category: "웨어러블 활동 인식",
          summary:
            "ExtraSensory 데이터에서 IMU 주파수 특징을 사용해 균형 정확도를 73.75%에서 86%로 높였으며 스마트워치 온디바이스 추론을 수행했습니다. Sensors(2023) 논문의 공동 저자입니다.",
          imageAlt:
            "활동 및 센서 조합별 균형 정확도를 비교하는 막대 그래프입니다.",
          skills: ["IMU", "활동 인식", "머신러닝", "엣지 AI"],
          links: { paper: "논문 보기" },
        },
      },
    },
    about: {
      title: "소개",
      paragraph:
        "머신러닝, 딥러닝, 컴퓨터 비전을 중점으로 연구하는 데이터 과학자입니다. 노트북 안에 머무르지 않고 실제 환경에서 작동하는 문제 해결을 좋아합니다.",
      journeyAction: "경력 보기",
    },
    research: {
      title: "연구 관심 분야",
      computerVision: "컴퓨터 비전",
      machineLearning: "머신러닝",
      edgeAI: "엣지 AI",
      dataScience: "데이터 과학",
      deepLearning: "딥러닝",
      realWorldApplications: "실제 응용",
    },
    skills: {
      title: "기술 역량",
      lead: "데이터를 유용한 모델과 시각화로 바꾸는 데 사용하는 도구와 기법입니다.",
      groups: {
        languages: {
          title: "프로그래밍 언어",
          items: { python: "Python", sql: "SQL", java: "Java" },
        },
        "machine-learning": {
          title: "머신러닝 및 딥러닝",
          items: {
            pytorch: "PyTorch",
            tensorflow: "TensorFlow",
            "scikit-learn": "scikit-learn",
            opencv: "OpenCV",
            yolo: "YOLO",
          },
        },
        "data-engineering-bi": {
          title: "데이터, 엔지니어링 및 BI",
          items: {
            pandas: "Pandas",
            numpy: "NumPy",
            langchain: "LangChain",
            docker: "Docker",
            git: "Git",
            "power-bi": "Power BI",
          },
        },
        "model-evaluation": {
          title: "모델 평가",
          items: {
            "experimental-design": "실험 설계",
            "model-metrics": "평가 지표 (mAP, BA, MOTA)",
          },
        },
      },
    },
    experience: {
      backLink: "홈으로 돌아가기",
      title: "경력",
      lead: "소프트웨어 개발부터 컴퓨터 비전까지의 경력입니다.",
      currentlyKnownAs: "현재",
      items: {
        "computer-vision-developer": {
          role: "컴퓨터 비전 개발자",
          description:
            "Barry Callebaut를 위해 12개 클래스를 사용하는 세그멘테이션 모델(YOLO11m-seg)을 학습해 mAP를 약 60%에서 82%로 높이고, 포대 분석 시간을 약 20분에서 약 5분으로 단축했습니다. Docker를 통해 Jetson에 추론을 배포했습니다. 또한 Ultragaz의 작업 동작을 모델링해 교대당 사람의 검토 시간을 약 3시간에서 약 15분으로 줄였습니다.",
        },
        "rd-researcher": {
          role: "R&D 연구원 (장학 연구원)",
          description:
            "ExtraSensory 데이터셋에서 IMU 센서의 주파수 특징을 사용해 부차 활동 인식의 balanced accuracy를 73.75%에서 86%로 높였으며 스마트워치에서 온디바이스 추론을 수행했습니다. Sensors(2023) 논문의 공동 저자입니다.",
        },
        "undergraduate-research": {
          role: "학부 연구원",
          description:
            "VISAPP 2023 제1저자 연구: PyTorch 그래프 신경망으로 3D 보행자를 추적해 기준 모델 대비 처리 속도를 20fps에서 40fps로 두 배 높였습니다.",
        },
        "software-development-intern": {
          role: "소프트웨어 개발 인턴",
          description:
            "SQL과 OutSystems 시스템으로 수작업 보고서와 지도를 대체했으며, 약 100명이 실시간 대시보드를 사용했습니다.",
        },
      },
    },
    contact: {
      title: "연락하기",
      lead: "데이터 과학 및 머신러닝 분야의 기회를 찾고 있습니다.",
      emailLabel: "이메일",
    },
    theme: {
      enableLight: "라이트 모드로 전환",
      enableDark: "다크 모드로 전환",
    },
    chart: {
      eyebrow: "데이터 살펴보기",
      summary: "헤시피에서 {start}부터 {end}까지 {count}건의 사건이 기록되었습니다.",
      tabListLabel: "데이터 보기 선택",
      weekdays: "요일별",
      neighborhoods: "주요 10개 지역",
      reasons: "주요 신고 사유",
      occurrences: "사건 수",
      sourceLabel: "출처",
      sourceName: "Fogo Cruzado (공개 데이터), 헤시피에서 기록된 사건",
      sourceNote: "공개 데이터는 분석 목적으로만 사용되었습니다.",
      categories: {
        weekdays: {
          Seg: "월",
          Ter: "화",
          Qua: "수",
          Qui: "목",
          Sex: "금",
          Sáb: "토",
          Dom: "일",
        },
        reasons: {
          "Homicídio/Tentativa": "살인/살인미수",
          "Tentativa/Roubo": "강도/미수",
          "Ação policial": "경찰 조치",
          "Não identificado": "미확인",
          Briga: "싸움",
          "Operação policial": "경찰 작전",
        },
      },
    },
  },
};
