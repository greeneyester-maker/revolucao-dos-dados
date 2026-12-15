# RETOMAR AQUI — Livro 2 "A Revolução dos Dados na Era da IA"

> ⚖️ **Cânon ativo:** bios, anos de experiência, cargo e cronologia do autor são decididos em
> `Meus Projetos\03-Canon\BIO-CANONICA.md`. Leia-o antes de editar qualquer um desses temas.
> Mapa de todo o ecossistema (site, 3 livros, cânon): `Meus Projetos\LEIA-ME.md` e
> `Meus Projetos\03-Canon\ESTADO-DO-PROJETO.md`.

> Documento de handoff escrito em 05/12/2026, atualizado em 07/12/2026 e
> **ressincronizado em 15/12/2026** (seção 11). Ele existe para que uma nova conversa sobre
> este livro comece sem precisar redescobrir nada. Leia primeiro.

---

## 1. ONDE TUDO MORA

```
C:\Users\Note HP\OneDrive\Documents\Meus Projetos\02-Livros\
├── 01-Desvendando o Mundo da Análise de Dados\     <- LIVRO 1 (publicado e estável)
│   └── site-livro\                                (repo: desvendando-analise-de-dados)
│
└── 02-A Revolução dos Dados na Era da IA\         <- LIVRO 2 (este documento)
    ├── livro-2\                                   FONTES DO LIVRO — a fonte da verdade
    │   ├── texto\                                 os 15 markdowns (00 a 14)
    │   ├── gerar_bookdata.py                      markdown -> site-livro-2/src/data/bookData.ts
    │   ├── gerar_txt.py / gerar_md.py             markdown -> LIVRO-2-TEXTO-COMPLETO.txt/.md
    │   ├── marcar.py / numerar.py                 marcadores de glossário e numeração
    │   ├── termos.py                              lista curada de termos com asterisco
    │   ├── empresas.py                            etiquetas de empresa (tooltip)
    │   ├── auditar_asteriscos.py                  auditoria (precisa dar "orfaos: 0")
    │   ├── publicar.py                            PIPELINE COMPLETO (ver seção 4)
    │   ├── medir_caps.py                          mede palavras por capítulo
    │   └── DOCUMENTACAO.md                        documentação técnica do projeto
    │
    ├── site-livro-2\                              O SITE (repo: revolucao-dos-dados)
    │   ├── manuscrito\                            espelho dos 15 markdowns (versionado)
    │   ├── docs\                                  dossiê, exports, ABRIR-O-LIVRO-2-AQUI.html
    │   └── src\                                   código React (Tailwind + Vite, bundle único)
    │
    ├── ABRIR-O-LIVRO-2-AQUI.html                  livro inteiro num arquivo (duplo-clique)
    ├── dossie-fontes-pesquisa.md                  fontes verificadas (seção 8 = podcasts)
    ├── FONTES-COMPLEMENTARES.md                   regras de uso dos PDFs de referência
    ├── LIVRO-2-TEXTO-COMPLETO.md / .txt           export completo (~24.500 palavras)
    └── RETOMAR-AQUI.md                            ESTE ARQUIVO
```

### Endereços públicos

| O quê | URL |
|---|---|
| Livro 2 (site) | https://greeneyester-maker.github.io/revolucao-dos-dados/ |
| Livro 2 (repo) | https://github.com/greeneyester-maker/revolucao-dos-dados |
| Livro 1 (site) | https://greeneyester-maker.github.io/desvendando-analise-de-dados/ |
| Livro 1 (repo) | https://github.com/greeneyester-maker/desvendando-analise-de-dados |
| Ipiranga (repo privado) | https://github.com/greeneyester-maker/ipiranga-dsp |

### Preview local (para ver antes de publicar)

```powershell
# livro 2
cd "C:\Users\Note HP\OneDrive\Documents\Meus Projetos\02-Livros\02-A Revolução dos Dados na Era da IA\site-livro-2"
npm run preview        # abre em http://localhost:4173/
```
O servidor de preview **cai quando a sessão reinicia** — suba de novo com o comando acima.
Alternativa sem servidor: duplo-clique em `ABRIR-O-LIVRO-2-AQUI.html`.

---

## 2. ESTADO ATUAL DO LIVRO 2

### Estrutura (13 capítulos, todos no formato Sentinela)

| Capítulo | Título | Palavras (corpo+listas) | Situação |
|---|---|---|---|
| Prefácio | O medo que ninguém fala em voz alta | 1.490 | formato próprio; Ernesto aparece só aqui; texto do autor (07/12) |
| 1 | O que está acontecendo agora | 2.181 | ✅ completo |
| 2 | O que os fundadores das IAs estão dizendo | 2.595 | ✅ + mesa ampliada (12 vozes) + Knuth/Galuppo |
| 3 | Do tirador de pedido ao auditor de máquinas | 1.927 | ✅ completo |
| 4 | A barra vertical | 1.752 | ✅ |
| 5 | A barra horizontal | 1.542 | ✅ |
| **6** | A camada semântica | **2.792** | ✅ **piloto aprovado pelo autor** |
| 7 | Confiança e alucinação analítica | 1.443 | ✅ (mais magro) |
| **8** | BI slop e a economia da atenção | 2.255 | ✅ completo |
| 9 | Soberania de dados | 1.602 | ✅ |
| 10 | Do T ao Pente | 1.758 | ✅ + reflexão da parceria (Galuppo) |
| 11 | O mapa: o que fazer na segunda-feira | 1.780 | ✅ |
| Final | Aprenda Mais: da leitura à prática | 1.341 | ✅ (Ernesto volta e fecha o arco) |

Glossário: **63 verbetes** em ordem alfabética. Sobre o autor: 129 palavras (não mexer sem ordem).
Termos marcados com asterisco: **49** (41 em MARK_LONG + 8 em MARK_SHORT, em `termos.py`).

> **Nota (15/12/2026):** as contagens de palavras acima são de 07/12/2026. Os caps 9 e 10
> foram ajustados na revalidação de fontes de 12/12/2026 (fatos e links), o que altera
> levemente os totais. Para número exato: `python medir_caps.py`.

### A anatomia de um estudo (padrão "A Sentinela")

Ordem fixa dos componentes, do início ao fim:

1. **Título** (frase) + subtítulo provocativo (pergunta) + tagline
2. **OBJETIVO** — um parágrafo: o que o leitor vai dominar
3. **Tópicos** (`## `) — títulos em CAIXA NORMAL ("O que é a Camada Semântica?"), faixa esmeralda de destaque
4. **Pergunta-chave** (`### Pergunta?`) — sútil (cinza, médio), sem numeração (removida em 05/12/2026)
5. **Caixa branca** abaixo de cada pergunta — 1 linha, cresce ao escrever, resposta salva no navegador (localStorage)
6. **Parágrafos** — texto corrido, sem numeração na margem (removida em 05/12/2026 — as recapitulações citam seções)
7. **Resposta curta** no primeiro parágrafo de cada bloco ("A resposta curta para a pergunta que abre…")
8. **Da Minha Trajetória** — memória real e inédita + `Conexão com o capítulo:`
9. **IA em Ação** — 4 itens (rótulo em negrito + aplicação prática), sempre com `Limite crítico`
10. **Como responderia?** — 3 recapitulações em lista, cada uma citando a seção onde a resposta está
11. **Ponte** — seção `## O que vamos ver no próximo capítulo?` com 3–4 linhas (menos no Capítulo Final)
12. **Referências** — fontes numeradas com data e link; **recolhidas por padrão** (cabeçalho clicável "Referências (N fontes)" com chevron, `transition-all duration-300 ease-out`)

**Quadros extintos em 07/12/2026:** `Na prática` e `Caso Ilustrativo (Hipotético)` foram removidos de todos os capítulos. As notas de rodapé saíram (`notes: []`) e o asterisco de glossário não é mais exibido — o termo fica sublinhado em azul com tooltip.

### Regras editoriais fixas (não quebrar)

- **Tom:** conversacional, pé no chão, humor seco. Não suavizar para texto corporativo genérico.
- **Nada de fato sem fonte** no dossiê. Casos ilustrativos são ficção marcada. Relatos do autor são reais.
- **Ernesto** aparece só no prefácio e no fechamento do Estudo Final — em nenhum outro lugar.
- **Asterisco:** só em termos que um leitor de fora da área teria dificuldade. Lista em `termos.py` (49 termos). Fora da lista de propósito: IA, BI, dashboard, métrica, copiloto, agente de IA, dado confidencial, Power BI, Power Query, piloto. O termo aparece **sublinhado em azul** com tooltip — o `*` não aparece na tela.
- **Etiquetas de empresa** (`empresas.py`): Stanley Black & Decker, dbt Labs, Gartner, Forrester, Microsoft, ThoughtSpot, Anthropic, Qlik, KDnuggets, Merriam-Webster — sublinhado + tooltip na 1ª aparição de cada estudo.
- **Cronologia do autor:** office boy na Bristol-Myers Squibb (2005–2006) → Kimberly-Clark (2006-2012) → Newell (2012-2017, 1º BI na raça em 2013) → Stanley Black & Decker (2017-2025, 4 funções) → saída fim de 2025 → 3 meses em Portugal em 2026 → escrita em 2026.
- **Memórias do "Da Minha Trajetória" não se repetem entre estudos.**
- **Nota de datas:** onde o dado depende de tempo, o texto diz o ano da medição (ver "Uma nota sobre datas" no prefácio).
- **Cores:** tudo na família do **azul cobalto** — primária `#154c79`, hover `#0f385a`, superfície
suave `#eff6ff`, texto de destaque `#1e40af`, bordas e foco `#1d4ed8`. Modo escuro: primária
`#60a5fa`, acento `#93c5fd`, superfície do hero `#0b132b`. Paleta trocada em 08/12/2026 — antes era o
verde esmeralda `oklch(46% 0.095 164)`, alinhada ao cristal azul da capa. Nada de amarelo/laranja.
O livro 1 (`desvendando-analise-de-dados`) continua no verde, de propósito, até decisão do autor.
- **Rótulo é "Capítulo N"** (não "Estudo") — decisão do autor.
- **iOS:** nenhum campo de digitação com fonte < 16px (regra global no CSS).

---

## 3. O PIPELINE (um comando só)

```powershell
cd "C:\Users\Note HP\OneDrive\Documents\Meus Projetos\02-Livros\02-A Revolução dos Dados na Era da IA\livro-2"
python publicar.py                    # gera site + exports + espelha no repo + build
python publicar.py --git "sua mensagem"   # o mesmo + commit + push (publica sozinho)
```

O `publicar.py` tem **3 guardas que falham antes do commit**: build com verificação de
código de saída, auditoria de asteriscos, e espelhamento do manuscrito. Se qualquer uma
falhar, ele para — um push com site quebrado não passa silenciosamente.

### Se o build quebrar por categoria nova

O conversor emite `category` nos quadros. Se aparecer um tipo novo no erro do `tsc`,
acrescente-o em **dois** lugares: `site-livro-2/src/data/types.ts` (tipo `BoxCategory`)
e `site-livro-2/src/components/book/BoxCard.tsx` (dicionário `CATEGORY`, com ícone e cor).

---

## 4. FLUXO DE VERIFICAÇÃO (adotado depois de dois acidentes)

**Antes de alterar qualquer coisa:**
1. Ler o arquivo antes de editar; confirmar o conteúdo depois (`'texto novo' in t`).
2. **Nunca usar curinga amplo em `Remove-Item`.** O padrão `Projeto Pat*` casa com
   "Projeto Padr**ã**o" também e apagou uma raiz vazia por engano. Deletar só com nome
   exato e completo, listando antes o que casa.
3. `git status` antes do commit; contagem de arquivos antes de mover.

**Para publicar:** `publicar.py` → `git status` → commit → push → **verificar no ar
buscando uma string nova do conteúdo**. Não verificar em ciclo: o deploy leva ~2 minutos,
e a API de Actions do GitHub às volta 404 (instabilidade) — o log do workflow pode não
ser acessível por aqui.

---

## 5. PESQUISA DE FONTES (podcasts e novas vozes)

Relatório completo em `dossie-fontes-pesquisa.md`, seção 8. Resumo:

| Fonte | O que rendeu | Onde usar |
|---|---|---|
| Karen Hao (DOAC 26/03/2026) | Klarna: 7.400 → 3.000 pessoas, IA em 70% do atendimento, receita dobrou; cortos por decisão, não só por capacidade | Estudos 1 e 3 |
| Ed Zitron (DOAC 27/08/2026) | estudo da OpenAI: zero correlação entre gasto com tokens e receita por funcionário | contraponto no Estudo 2 |
| Alex Hormozi (DOAC 20/07/2026) | 11 VAs (US$ 11 mil/mês) substituídos por sistema de US$ 350 mil | Estudos 2, 4, 6 |
| Yampolskiy (DOAC 04/09/2025) | 60% dos empregos substituíveis hoje; 99% em 5 anos; "não existe plano B" | Estudos 2, 4 |
| Yoshua Bengio (DOAC 18/12/2025) | "trabalhe no ser humano que você pode se tornar… o toque humano vai valer cada vez mais" | Estudo 10 |
| Shane Legg (25/11/2026) | >50% de AGI mínima antes de 2028 + ensaio de economia do DeepMind Institute | Estudo 2 |
| Jaan Tallinn (2026) | P(doom) "não chega a 70%"; roleta russa; seleção por comportamento | Capítulo 2 |
| Nate Soares (2026) | relatório da METR censurado; "o QI para destruir o mundo cai 1 ponto/ano" | Estudo 2 |
| Stuart Russell (2026) | "não existe futuro com seres humanos e superinteligência insegura" | Capíto 2 |
| Mo Gawdat (DOAC 2023) | ⚠️ episódio de 2023; o "16.000/mês" da descrição é de 2026 (Goldman) | evitar confundir |
| Amen + Sejnowski (DOAC 2025) | estudo MIT "Your Brain on ChatGPT": 79 vs 42 conexões — **o "47%" não está no paper** | usar os números reais |

---

## 6. BUGS JÁ ENCONTRADOS E CORRIGIDOS (não repetir)

| Bug | Causa | Correção |
|---|---|---|
| Build do CI quebrado sem aviso | conversor punha a ponte da recapitulação no quadro (`category` inexistente) + `publicar.py` não checava o retorno do build | ponte voltou a ser parágrafo; `publicar.py` agora falha |
| Zoom do iOS ao tocar na caixa | campo com fonte < 16px (Safari dá zoom na página) | 16px em todos os campos + regra global no CSS |
| Modo foco: botão principal perdia a função | estado "revelado" individual sobrevivia ao desligar/religar | `useEffect` reseta o estado quando o foco desliga |
| Modo foco: dava para abrir mas não fechar | sem botão individual | botão "Ocultar quadro" em cada quadro |
| Termos com acento não viravam link | regex do glossário usava nomes sem acento | índice usa os nomes originais |
| Perguntas de recapitulação do cap. 5 sumiram | script de limpeza apagou todas as `*Pergunta para você*` | restauradas; nunca remover em massa |

---

## 7. PENDÊNCIAS (atualizado em 15/12/2026)

1. **Revisão de leitura completa** — reler os 13 capítulos em sequência procurando repetições,
   ritmo quebrado e frases ocas depois das emendas. Continua válida.
2. **Uniformidade de tamanho** (opcional, decisão do autor): caps mais magros 7 (1.443),
   10 (1.758), 5 (1.542), 9 (1.602); cap 6 estourou (2.792).
3. **Figuras:** 25 ganchos definidos; aguardando as imagens do autor.
4. **Áudios do livro 2 — RESOLVIDO (dez/2026):** o autor enviou os `.m4a` (13 resumos,
   13 podcasts, capa e encerramento) em `site-livro-2/public/audios/`; build + push feitos e
   **verificado no ar** (áudio do cap. 1 responde 200, 1.142 KB).
5. **Painel de analytics:** Cloudflare instalado nos 3 volumes (beacon sem cookies). O painel
   de visitas/origens não foi construído — e o antigo asset `painel-livros/` não existe mais
   no workspace; se o autor quiser, constrói-se do zero.
6. **Livro 1:** share + analytics + players publicados. Segue opcional o alinhamento de
   nomenclatura ("Desafio do Analista" → "Na prática", 12 ocorrências).
7. **Livro 1 — funil para os livros 2/3:** o L1 não aponta para L2/L3 em lugar nenhum
   (bloqueante 4 do `03-Canon\ESTADO-DO-PROJETO.md`). Ação: 1 parágrafo de travessia no fim
   do L1 + bios/meta descriptions — depende de copy do autor.
8. **Cases:** o antigo "repo privado Ipiranga" virou `petro-via-brasil` no GitHub (Pages
   público, dados fictícios). Ecossistema atual dos cases: `nutri-global-brasil`,
   `volt-motors-brasil`, `petro-via-brasil` — nada de material de ex-empregadores.

---

## 8. COMANDOS DO DIA A DIA

```powershell
# publicar tudo
cd "C:\Users\Note HP\OneDrive\Documents\Meus Projetos\02-Livros\02-A Revolução dos Dados na Era da IA\livro-2"
python publicar.py --git "mensagem do que mudou"

# medir palavras por capítulo
python medir_caps.py

# auditar asteriscos
python auditar_asteriscos.py          # precisa terminar com "orfaos: 0"

# ver localmente antes de publicar
cd "..\site-livro-2"; npm run preview

# livro sem servidor (arquivo único)
..\ABRIR-O-LIVRO-2-AQUI.html
```

---

## 9. CONTEXTO QUE UMA NOVA CONVERSA PRECISA SABER

- O livro é a continuação de "Desvendando o Mundo da Análise de Dados" (livro 1). Mesmo
  layout, mesma dinâmica, conteúdo próprio.
- Público: profissionais de BI e dados no Brasil, 2026. Tom pé no chão, sem jargão
  injustificado, com analogias do dia a dia.
- O personagem **Ernesto** é composto (soma de conversas reais) — não é pessoa real.
- O fio condutor é a trajetória real do **José Cabral**.
- Git do livro 2: branch `main`, remote `origin`. O GitHub publica sozinho a cada push.
- A pasta principal hoje é `Meus Projetos\02-Livros\`, com os 3 volumes (`01-`, `02-`, `03-`).
  Estrutura completa: `Meus Projetos\LEIA-ME.md`.
- Backups: o antigo `C:\Users\Note HP\OneDrive\Desktop\Cabral\Backup_Livros_2026-12-04\`
  provavelmente migrou na reorganização de 14/12/2026 — conferir em
  `Meus Projetos\06-Material-Processos\Cabral\` antes de usar.
- O site do portfólio e os painéis de cases são o ecossistema `greeneyester-maker` (site
  `jose-cabral`; painéis `nutri-global-brasil`, `volt-motors-brasil`, `petro-via-brasil`).
  Nomes antigos (Nestlé, BYD, Ipiranga, Valenza) não existem mais.

*Documento gerado em 05/12/2026 e atualizado em 07/12/2026. Ele mora na raiz da pasta do
livro 2 e uma cópia vai em `site-livro-2/docs/` (versionada no GitHub).*

---

## 10. O QUE MUDOU NA ÚLTIMA RODADA (07/12/2026, commit `869742f` e seguintes)

- **Prefácio reescrito pelo autor** e revisão de voz: a cena de abertura agora é em **2ª
  pessoa** — o leitor *é* o Ernesto ("Você é um analista de BI de 41 anos chamado Ernesto...").
  A voz do autor ("Deixe-me contar...") começa depois do divisor.
- **"O mapa desta viagem"** substituído pelo texto novo (trilha em 4 etapas + Capítulo Final).
- **Labels novas no glossário:** Power Query, Power Pivot, Power Maps, Power BI, Agentes de
  IA e Bristol-Myers (6 verbetes criados/ativados; glossário foi a 63 verbetes).
- **Negrito** na abertura das quatro atitudes; **link clicável** para o site do livro 1
  (RichText ganhou suporte a `[texto](url)`).
- **Knuth + Galuppo** incorporados (versão leve): 1 parágrafo no cap. 2 (Christmas Lecture,
  com 3 referências novas) e 1 no cap. 10 (a síntese da parceria humano-máquina).
- **Correções de estrada:** cap. 2 ref [20] ("gastar com tokens"); export `.txt` sem o
  rótulo "ESTUDO FINAL" (agora "CAPÍTULO FINAL").
- **Verificado no ar:** 2ª pessoa, mapa novo, link (anotação clicável no PDF), labels,
  Knuth e Galuppo — todos confirmados no site publicado.

---

## 11. RODADAS DEPOIS DE 07/12/2026 (registro — não redescobrir)

| Data | Rodada |
|---|---|
| 12/12/2026 | **Revalidação completa** (caps 1–11 + bônus): todas as referências lastreadas em fonte primária, 0 sem lastro, 0 404. Laudo em `03-Canon\REVALIDACAO-L2.md`. Ajustes de precisão aplicados e publicados (commits `90896e8`, `92ed5fb`). |
| 12/12/2026 | **Bug do negrito resolvido** (`c0ed1f1`): `<strong>` vazava como texto nos parágrafos OBJETIVO e nos boxes "Conexão com o capítulo" — causa raiz no `splitEmbeddedLabel` do `RichText.tsx`; fix em `primeiroIndiceDeRotulo`. Verificado no ar (0 tags literais). |
| 13/12/2026 | **Capa canônica** (`f83de21`): cargo no passado ("foi coordenador de BI, Analytics e Data Delivery"). |
| 14/12/2026 | **Botões de apoio** (`1e11bf6` e seguintes): "Apoie via Pix", estáticos, contraste nos dois modos. Verificado no ar. |
| 14/12/2026 | **Reorganização de pastas:** workspace para `Meus Projetos\` (site em `01-Portfolio`, livros em `02-Livros`, cânon em `03-Canon`). |
| 15/12/2026 | **Documentação ressincronizada** (este arquivo + `livro-2\DOCUMENTACAO.md`): caminhos, nomes e pendências conforme o estado real; áudios confirmados no ar. |