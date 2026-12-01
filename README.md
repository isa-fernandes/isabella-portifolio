# Portfólio — Isabella Fernandes

Site de portfólio construído com React + Vite, pensado para ser publicado no GitHub Pages e apresentar projetos de ciência de dados para recrutadores.

## Rodando localmente

```powershell
npm install
npm run dev
```

## Build de produção

```powershell
npm run build
npm run preview   # para conferir o build localmente
```

## Publicando no GitHub Pages

1. Suba este repositório para o GitHub.
2. Em **Settings → Pages**, defina a fonte como **GitHub Actions**.
3. Confira `vite.config.js`: o campo `base` precisa bater com a URL final do site.
   - Se o repositório se chamar `isabella-portifolio` e o site ficar em
     `https://<seu-usuario>.github.io/isabella-portifolio/`, mantenha
     `base: "/isabella-portifolio/"`.
   - Se este for o repositório especial `<seu-usuario>.github.io` (publicado
     na raiz do domínio), troque para `base: "/"`.
4. Faça push para a branch `main`. O workflow em
   `.github/workflows/deploy.yml` builda o site e publica automaticamente.
5. Se o nome do repositório mudar, atualize também `pathSegmentsToKeep` em
   `public/404.html` (ver seção "Rotas e GitHub Pages" abaixo).

## Rotas e GitHub Pages

O site tem três rotas: `/` (página inicial, com habilidades e projetos em
destaque), `/projetos` (catálogo completo) e `/experiencia` (experiência
profissional completa). A análise de ocorrências é acessada pelo painel Power
BI do projeto, não por um gráfico interativo embutido no site. Como o GitHub Pages não tem roteamento no servidor,
um acesso direto a uma rota interna ou um F5 devolveria 404. Por isso o
projeto usa o truque "spa-github-pages": `public/404.html` redireciona para
`index.html` codificando o caminho original, e um script em `index.html`
desfaz essa codificação e restaura a URL. Isso já funciona sem configuração
extra — só atualize `pathSegmentsToKeep` em `public/404.html` se o nome do
repositório mudar.

## Estrutura

```
src/
  components/   # Navbar, Hero, About, Skills, Projects, Contact, Footer
  pages/         # HomePage, ProjectsPage ("/projetos") e ExperienciaPage
  data/          # Conteúdo editável: skills.js, projects.js, experience.js, recifeSummary.json
  App.jsx        # Configura as rotas e monta Navbar/Footer
```

Para adicionar ou editar um projeto, atualize `src/data/projects.js` e
adicione o conteúdo correspondente em `src/i18n/messages.js` para PT, EN e KO.

## Análise de ocorrências em Recife

O projeto Fogo Cruzado abre o [painel interativo no Power BI](https://app.powerbi.com/view?r=eyJrIjoiNWMxM2M2NTMtYzkwNy00NDZhLTk4ZGEtNDQ2Y2VhMmM2MjEyIiwidCI6IjUyNzU0MWI1LTFjNTktNDkzOS04YTc4LTk0ZjdkNGY5YzBjZCJ9&nocache=1).
A página `/projetos` usa uma captura local do painel em
`src/assets/projects/fogo-cruzado-dashboard.png`; o relatório completo e
interativo continua disponível pelo link do projeto.

