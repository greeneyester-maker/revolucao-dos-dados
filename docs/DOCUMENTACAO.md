# Documentação do Livro 2 — "A Revolução dos Dados na Era da IA"

> José Cabral · São Paulo, 2026 · edição digital interativa
> Última atualização desta documentação: 07/12/2026

---

## 1. Onde tudo mora

```
C:\Users\Note HP\OneDrive\Documents\Livros\
├── 01-Desvendando o Mundo da Análise de Dados\     <- Livro 1
│   └── site-livro\                                (repo: desvendando-analise-de-dados)
│
├── 02-A Revolução dos Dados na Era da IA\         <- Livro 2  ← este documento
│   ├── livro-2\                                   FONTES DO LIVRO (a fonte da verdade)
│   │   ├── texto\                                 os 15 markdowns (prefácio + 11 capítulos +
│   │   │                                          Aprenda Mais + glossário + sobre o autor)
│   │   ├── gerar_bookdata.py                      markdown -> site (bookData.ts)
│   │   ├── gerar_txt.py / gerar_md.py             markdown -> exports .txt / .md
│   │   ├── marcar.py / numerar.py                 marcadores de glossário / numeração (inativa)
│   │   ├── termos.py                              lista curada de termos com asterisco
│   │   ├── empresas.py                            etiquetas de empresa (tooltip)
│   │   ├── auditar_asteriscos.py                  auditoria automática de asteriscos
│   │   ├── publicar.py                            pipeline completo (ver seção 3)
│   │   ├── fix_*.py                               scripts das rodadas de revisão (histórico)
│   │   └── DOCUMENTACAO.md                        este arquivo
│   │
│   ├── site-livro-2\                              O SITE (repo: revolucao-dos-dados)
│   │   ├── manuscrito\                            espelho dos markdowns (versionado = backup)
│   │   ├── docs\                                  dossiê, exports, prompts, ABRIR-O-LIVRO-2-AQUI.html
│   │   ├── public\audios\                         pasta dos áudios (resumo + podcast) + README
│   │   └── src\                                   código React do site
│   │
│   ├── ABRIR-O-LIVRO-2-AQUI.html                  livro inteiro num arquivo só (duplo-clique)
│   ├── dossie-fontes-pesquisa.md                  fontes verificadas de todos os fatos
│   ├── FONTES-COMPLEMENTARES.md                   regras de uso dos PDFs de referência
│   ├── LIVRO-2-TEXTO-COMPLETO.md / .txt           export completo do livro
│   ├── RETOMAR-AQUI.md                            guia de retomada (estado, pipeline, pendências)
│   └── PROMPT-*.md                               prompts de auditoria
│
├── impressao-atual\                               28 PDFs novos dos dois livros (com texto selecionável)
├── painel-livros\                                 painel de métricas (asset; ver seção 7)
├── MIGRACAO-NOVO-NOTEBOOK.md                      inventário + setup do notebook novo
└── requirements.txt                               stack Python do projeto
```

**Regra de ouro:** o markdown em `livro-2/texto/` é a única fonte da verdade. O site e os exports são **gerados** — nunca editados à mão.

---

## 2. O formato de matéria de estudo (padrão "A Sentinela")

Cada capítulo segue esta anatomia, nesta ordem:

| # | Elemento | Como é |
|---|---|---|
| 1 | **Título** | frase + subtítulo provocativo (pergunta) |
| 2 | **OBJETIVO** | um parágrafo: o que o leitor vai dominar |
| 3 | **Tópico** | `## Título` em CAIXA NORMAL, faixa esmeralda de destaque |
| 4 | **Pergunta-chave** | `### Pergunta?` — sútil (cinza, médio), sem numeração |
| 5 | **Caixa branca** | campo de uma linha abaixo de cada pergunta; cresce ao escrever; resposta salva no navegador |
| 6 | **Parágrafos** | texto corrido, sem numeração na margem (removida em 06/12/2026) |
| 7 | **Resposta curta** | o primeiro parágrafo de cada bloco começa com "A resposta curta para a pergunta que abre..." |
| 8 | **Da Minha Trajetória** | memória real e inédita + `Conexão com o capítulo:` |
| 9 | **IA em Ação** | 4 itens (rótulo em negrito + aplicação prática concreta), sempre fechando com `Limite crítico` |
| 10 | **Como responderia?** | 3 perguntas de recapitulação, cada uma citando a seção onde a resposta está |
| 11 | **O que vamos ver no próximo capítulo?** | seção `## ` com 3–4 linhas ligando a dor resolvida ao gancho do próximo |
| 12 | **Referências** | fontes numeradas + data — **carrega recolhida**: cabeçalho clicável "Referências (N fontes)" com chevron, expande/recolhe só aquele capítulo (`transition-all duration-300 ease-out`) |

**Regras editoriais fixas:**
- Parágrafos densos e completos (unidade de pensamento, sem picotar frases soltas).
- Quadros removidos em 07/12/2026 (decisão do autor): **"Na prática"** e **"Caso Ilustrativo (Hipotético)"** não existem mais. As explicações conceituais e os relatos reais permanecem no corpo do texto.
- **Sem asteriscos de glossário no texto:** os termos ficam sublinhados em azul com tooltip (a marcação `*` continua no `bookData` apenas para o componente; a exibição omite o asterisco). Notas de rodapé foram removidas (`notes: []`).
- Empresas levam etiqueta (tooltip) via `empresas.py`.
- Nenhum fato sem fonte no dossiê. Relatos do autor são reais; casos hipotéticos, quando aparecem no corpo, estão marcados no texto.
- Ernesto aparece no prefácio e no fechamento do Capítulo Final. No prefácio, a cena de abertura é escrita na **2ª pessoa** — o leitor *é* o Ernesto.
- Gancho de transição: cada capítulo fecha com a seção "O que vamos ver no próximo capítulo?" (resumo de 3–4 linhas).
- Nomenclatura: sempre **"capítulo"** (nunca "estudo"). O último é **"Capítulo Final — Aprenda mais: da leitura à prática"**, e fecha com o convite ao podcast e aoapoio voluntário.
- Botões têm micro-animação: `transition-all duration-300 ease-out hover:scale-[1.02] active:scale-[0.98]` (`src/components/ui/button.tsx`).
- **Exceção — botão de apoio (Pix):** fica 100% estático (sem escala/ flutuação: `!scale-100` em todos os estados), com transição apenas de cor para um azul mais claro da mesma paleta (`transition-colors duration-300 ease-out hover:bg-primary/80`). Regra em `src/components/book/SupportButton.tsx`.
- **Referências recolhidas:** lógica em `src/components/book/BoxCard.tsx` (`isRefs`); a contagem de fontes vem de `block.rows`.

---

## 3. O pipeline (`python publicar.py`)

```
1. gerar_bookdata.py   -> site-livro-2/src/data/bookData.ts   (marca termos, etiquetas de empresa)
2. gerar_txt.py        -> LIVRO-2-TEXTO-COMPLETO.txt
3. gerar_md.py         -> LIVRO-2-TEXTO-COMPLETO.md
4. auditar_asteriscos.py -> precisa dar "asteriscos orfaos: 0"
5. espelha livro-2/texto/*.md   -> site-livro-2/manuscrito/
   espelha dossiê/exports/docs  -> site-livro-2/docs/
6. npm run build       -> site-livro-2/dist/index.html
   copia               -> ABRIR-O-LIVRO-2-AQUI.html
7. (opcional) --git "mensagem"  -> commit + push -> o GitHub Pages publica sozinho
```

**Depois de cada `git push`, o site atualiza sozinho** em
`https://greeneyester-maker.github.io/revolucao-dos-dados/` (propagação de 1 a 3 minutos;
para conferir: `Ctrl+F5` ou abrir com `?z=` na URL). O repositório antigo
`livro2-depois-do-dashboard` foi **excluído**; o nome anterior `livro2-revolucao-dos-dados`
redireciona automaticamente para o novo.

---

## 4. Como editar o livro

1. Edite o markdown em `livro-2/texto/NN-capitulo-NN.md` (nunca o `.ts`, nunca o `.txt`).
2. Rode `python publicar.py`.
3. Confira no preview (seção 5) ou imprimindo o site (seção 6).
4. Rode `python publicar.py --git "o que mudou"`.

### Convenções do markdown

```markdown
# Capítulo 8 — Título do capítulo          <- título + tagline em negrito na linha seguinte

**OBJETIVO:** uma frase do que o leitor vai dominar.

---

## Tópico em caixa normal                  <- h2: faixa esmeralda

### Pergunta-chave que abre o bloco?      <- h3: sem numeração

Parágrafo de corpo. A resposta curta para a pergunta que abre a seção: ...

- **Termo em negrito:** listas com bullet (`- `) ficam fora da contagem de parágrafos.

---

## Da Minha Trajetória

**TÍTULO DO QUADRO**

Texto da memória real...

**Conexão com o capítulo:** ...

---

## Caso Ilustrativo (Hipotético)
**O problema:** ... **O erro:** ... **A virada:** ... **A lição:** ...

## IA em Ação — como a máquina acelera esta etapa
- item 1 / item 2 / item 3 / item 4 (Limite crítico)

## Na prática
**Cenário:** ... **O que fazer:** 1..3  **Checagem rápida:** 2 perguntas

## Como responderia?
*Pergunta para você: Pergunta de recapitulação? (na seção "Título da ### que responde")*

## Referências
[1] Fonte. data. Disponível em: ...
```

**Links** usam sintaxe markdown `[texto](https://...)` — o renderizador (`src/lib/richText.ts`)
converte em link clicável; nos exports `.txt` viram `texto (url)`.

**Áudios:** os caminhos ficam em `CHAPTER_AUDIO` (`src/components/book/ChapterAudioPlayer.tsx`);
nomes de arquivo e pasta em `public/audios/README.md`. Sem o arquivo, o player mostra
"Áudio resumo em breve" / "Podcast em breve" — a interface não quebra.

---

## 5. Comandos do dia a dia

```powershell
# publicar tudo (sem git)
cd "C:\Users\Note HP\OneDrive\Documents\Livros\02-A Revolução dos Dados na Era da IA\livro-2"
python publicar.py

# publicar e subir para o GitHub
python publicar.py --git "o que mudou"

# ver o livro no computador (preview, porta 4173)
cd "..\site-livro-2"
npm.cmd run preview

# livro sem servidor nenhum (duplo-clique)
..\ABRIR-O-LIVRO-2-AQUI.html

# auditoria rápida de asteriscos
python auditar_asteriscos.py
```

**Imprimir o site para auditoria** (PDF com texto selecionável, via Edge headless):
```
msedge --headless --disable-gpu --virtual-time-budget=20000 --print-to-pdf=saida.pdf "https://greeneyester-maker.github.io/revolucao-dos-dados/#/capitulo/capitulo-1"
```
Os 28 PDFs atuais estão em `Livros\impressao-atual\`.

---

## 6. Identidade visual e funcionalidades

| Uso | Cor |
|---|---|
| Cor principal (destaque, links, bordas) | azul cobalto `#154c79` |
| Fundo | branco / cinza muito claro |
| Texto | escuro de alto contraste |
| Categorias dos quadros | família azul (`#1d4ed8`, `#154c79`, `#2563eb`, `#0f385a`, neutro) |
| Termo de glossário | azul + sublinhado pontilhado + tooltip (o asterisco aparece na impressão) |
| Etiqueta de empresa | mesmo estilo, ícone de prédio |
| Modo escuro | primária `#60a5fa`, acento `#93c5fd`, superfície do hero `#0b132b` |

**Capa (HeroCover):** a ilustração `public/hero-bg.png` (JPEG de 1344×756 salvo com extensão `.png`) é
desenhada em duas camadas no `src/index.css` pela classe `.hero-capa` — `::before` com a imagem
(`cover`, `right center`, ocupando a lateral direita de cima a baixo) e `::after` com o gradiente de
fusão. No claro, o gradiente casa com `--hero-surface: #eceff1`; no escuro, o fundo claro da imagem
desaparece no azul profundo (`brightness(0.32)` + overlay duplo), restando só o cristal. Tablet
(768–1023px): `45% auto` ancorado em `right bottom`. Mobile (<768px): `60% auto`, `center bottom`,
`opacity .4`, gradiente vertical.

Funcionalidades do leitor: barra lateral com progresso (salvo no navegador), busca no livro
(`Ctrl K`), tamanho de fonte P/M/G, tema claro/escuro, modo foco, checklists com persistência,
glossário completo, apoio via Pix, **player de áudio** (Resumo/Podcast) no prefácio, nos 11
capítulos e no Capítulo Final, **botão Compartilhar** no topo e no fim de cada capítulo
(link do capítulo, copiar, LinkedIn, WhatsApp, e-mail, compartilhamento nativo e QR Code) e
**Cloudflare Web Analytics** (beacon sem cookies, sem banner de consentimento).

---

## 7. Estado do trabalho (07/12/2026)

**Formato:** os 13 estudos (prefácio + capítulos 1–11 + Capítulo Final) estão **todos** no
formato Sentinela. A numeração de parágrafos foi **removida** (06/12) e as recapitulações
passaram a citar a seção onde a resposta está — nada quebra quando o texto muda.

**Rodadas já aplicadas e publicadas:**

| Rodada | Conteúdo |
|---|---|
| Gemini 1–3 | typos, duplicações, "estudo"→"capítulo", quadros enxutos, ganchos em todos os capítulos |
| Numeração | remoção da numeração marginal e dos ranges; recaps por seção; prefácio e docs atualizados |
| Editorial | correções gramaticais (caps. 1, 4, 5, 7, 8, 12), enumerações em prosa → bullets, parágrafos que estavam colados em um bloco (todos os capítulos) separados de novo |
| Compartilhar | botão + modal nos dois livros (`5284f31`) |
| Cloudflare | beacon de analytics nos dois livros (`d095ae7`) |
| Áudios | mapa `CHAPTER_AUDIO` com 13 seções; pasta `public/audios/` documentada (`a800802`) |
| Prefácio | voz em 2ª pessoa (o leitor é o Ernesto), labels novas (Power Query/Pivot/Maps/BI, Agentes de IA, Bristol-Myers), negrito na abertura das 4 atitudes, link para o livro 1, "O mapa desta viagem" reescrito (`472070a`) |
| Knuth/Galuppo | 1 parágrafo no cap. 2 (Christmas Lecture + 3 referências) e 1 no cap. 10 (parceria humano-máquina) (`472070a`) |
| Impressos | 28 PDFs novos gerados por Edge headless e auditados (zero truncamento, zero perda de texto) |

**Pendências:

| # | Item | Estado |
|---|---|---|
| 1 | Áudios do livro 2 | aguardando os arquivos do autor em `public/audios/` (nomes no README da pasta) |
| 2 | Painel de analytics | construir quando o Cloudflare acumular ~24h de dados (o painel em `painel-livros/` é asset reaproveitável) |
| 3 | Livro 1: "Desafio do Analista" → "Na prática" | opcional, alinhamento de nomenclatura entre os livros |
| 4 | Revisão de leitura completa | reler os 13 estudos em sequência no site (agora com tudo padronizado) |

Backups: `C:\Users\Note HP\OneDrive\Desktop\Cabral\Backup_Livros_2026-12-04\` (tar.gz dos dois projetos).