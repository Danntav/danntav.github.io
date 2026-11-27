# Guia do site

## Estrutura

```
danntav.github.io/
├── index.html        esqueleto da página (quase nunca precisa mexer)
├── 404.html          página de "não encontrado"
├── .nojekyll         NÃO APAGAR: sem ele o GitHub não serve os .md
├── README.md         descrição do repositório
├── GUIDE.md          este guia
├── content/          todo o texto do site
│   ├── site.yml      nome, subtítulo, fotos, redes, ordem dos projetos, snippet, texto do contato
│   ├── home.md       foto/fundo e texto de apresentação da Home
│   ├── about.md      página About
│   ├── resume.md     experiência, formação, skills, idiomas
│   ├── books.yml     livros
│   └── projects/     um .md por projeto
└── assets/
    ├── css/style.css     visual (cores e fontes no topo)
    ├── js/site.js        lê content/ e monta as páginas (não precisa mexer)
    ├── images/general/   fotos de perfil, fundo, og-image (prévia de link)
    ├── books/            capas
    ├── pdfs/cv.pdf
    └── projects/project_<nome>/   mídias de cada projeto
```

Regra geral: **texto em `content/`, arquivos de mídia em `assets/`**.

## Ver localmente

Na pasta do projeto:

```
python -m http.server 8000
```

Abrir `http://localhost:8000`. Abrir o `index.html` com duplo clique não funciona (o navegador bloqueia a leitura dos arquivos).

## Editar texto

Abrir o `.md` correspondente em `content/` e escrever normalmente. Quebra de linha simples quebra a linha no site; linha em branco separa parágrafos.

## Novo projeto

1. Criar a pasta `assets/projects/project_meu/` e colocar as fotos e vídeos nela.
2. Criar `content/projects/meu.md`:

   ```markdown
   ---
   title: Nome do Projeto
   year: 2026
   status: in progress          # opcional
   summary: Uma frase para as listas.
   tags: [FPGA, C]
   cover: assets/projects/project_meu/cover.jpg
   github: https://github.com/Danntav/repo   # opcional
   ---

   ## Primeira seção

   Texto...
   ```

3. Adicionar `- meu` na lista `projects:` do `site.yml`. A ordem da lista é a ordem no site; os 4 primeiros aparecem na Home (`home_projects` no `site.yml`).

## Formatação

| Escrever | Resultado |
|---|---|
| `## Título` | título de seção |
| `**negrito**`, `*itálico*`, `` `código` `` | formatação no meio da frase |
| `[texto](https://...)` ou só a URL | link |
| `- item` / `1. item` | lista |
| `> **NOTE:** texto` | caixa de destaque |
| `<p class="center">texto</p>` | texto centralizado |
| `<!-- anotação -->` | não aparece no site (bom para TODOs) |

## Fotos e vídeos

| Escrever | Resultado |
|---|---|
| `![legenda](assets/.../foto.jpg)` | imagem com legenda |
| duas ou mais imagens em linhas seguidas (sem linha em branco entre elas) | imagens lado a lado |
| `![legenda](assets/.../video.mp4)` | vídeo com controles |
| `![legenda](assets/.../clip.mp4 "gif")` | vídeo em loop, mudo, tipo gif |
| `*texto em itálico*` sozinho logo abaixo de imagem, tabela ou código | legenda |

Antes de adicionar, reduzir fotos para no máximo ~1600px de largura (JPG). Vídeos: preferir MP4 H.264 com até 1280px de largura.

## Código

Três crases com o nome da linguagem:

````markdown
```c
int main(void) { return 0; }
```
````

O site colore o código e adiciona botão de copiar. Para embutir um gist, colar só a URL (`https://gist.github.com/...`) numa linha sozinha.

## Tabela

```markdown
| Peça | Modelo |
|---|---|
| CPU  | Atheros AR9331 |
```

## Outras páginas

- **Livros:** adicionar um bloco no `books.yml`. `status`: `rec`, `read` ou `reading`; `stars`: 0 a 5; se `note` tiver texto, aparece o botão "Comment" com o balão.
- **Resume:** listas no topo do `resume.md`.
- **Nome, subtítulo, fotos, redes:** `site.yml`. Foto e fundo da Home: `home.md`.
- **Cores e fontes:** primeiras linhas do `assets/css/style.css` (`--accent`, `--serif`, `--sans`, `--mono`).

Fontes usadas: **Lora** (títulos e nomes), **DM Sans** (texto corrido, menu, botões), **JetBrains Mono** (código, datas, tags).

## Publicar

Commit e push. O GitHub Pages atualiza em cerca de 1 minuto.

## Cuidados

- No YAML (entre os `---` e nos `.yml`), texto que contém `: ` (dois-pontos + espaço) precisa estar entre aspas: `summary: "PID vs LQR: comparação"`.
- Página em branco ou erro na tela: quase sempre YAML inválido ou caminho de arquivo errado. A mensagem de erro mostra qual arquivo falhou.
