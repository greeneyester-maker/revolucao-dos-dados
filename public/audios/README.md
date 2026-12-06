# Áudios do Site-Livro — "A Revolução dos Dados na Era da IA"

Coloque os arquivos de áudio **nesta pasta** (`public/audios/`) com os nomes
exatos abaixo. O mapa em `src/components/book/ChapterAudioPlayer.tsx` já aponta
para eles (via `import.meta.env.BASE_URL`, funcionando no GitHub Pages).
Enquanto um arquivo não existir, o player mostra o aviso discreto
"Áudio resumo em breve" / "Podcast em breve" — a interface não quebra.

## Faixa "Resumo" (síntese rápida, < 2 min)

| Seção do site | Arquivo |
|---|---|
| Prefácio | `Revolucao dos Dados_00prefacio.m4a` |
| Capítulo 1 | `Revolucao dos Dados_cap01.m4a` |
| Capítulo 2 | `Revolucao dos Dados_cap02.m4a` |
| Capítulo 3 | `Revolucao dos Dados_cap03.m4a` |
| Capítulo 4 | `Revolucao dos Dados_cap04.m4a` |
| Capítulo 5 | `Revolucao dos Dados_cap05.m4a` |
| Capítulo 6 | `Revolucao dos Dados_cap06.m4a` |
| Capítulo 7 | `Revolucao dos Dados_cap07.m4a` |
| Capítulo 8 | `Revolucao dos Dados_cap08.m4a` |
| Capítulo 9 | `Revolucao dos Dados_cap09.m4a` |
| Capítulo 10 | `Revolucao dos Dados_cap10.m4a` |
| Capítulo 11 | `Revolucao dos Dados_cap11.m4a` |
| Capítulo Final (Aprenda Mais) | `Revolucao dos Dados_final.m4a` |

## Faixa "Podcast" (conversa com exemplos e metáforas extras)

| Seção do site | Arquivo |
|---|---|
| Prefácio | `podcast_revolucao_dados_prefacio.m4a` |
| Capítulo 1 | `podcast_revolucao_dados_01.m4a` |
| Capítulo 2 | `podcast_revolucao_dados_02.m4a` |
| Capítulo 3 | `podcast_revolucao_dados_03.m4a` |
| Capítulo 4 | `podcast_revolucao_dados_04.m4a` |
| Capítulo 5 | `podcast_revolucao_dados_05.m4a` |
| Capítulo 6 | `podcast_revolucao_dados_06.m4a` |
| Capítulo 7 | `podcast_revolucao_dados_07.m4a` |
| Capítulo 8 | `podcast_revolucao_dados_08.m4a` |
| Capítulo 9 | `podcast_revolucao_dados_09.m4a` |
| Capítulo 10 | `podcast_revolucao_dados_10.m4a` |
| Capítulo 11 | `podcast_revolucao_dados_11.m4a` |
| Capítulo Final (Aprenda Mais) | `podcast_revolucao_dados_final.m4a` |

Se uma seção ficar sem podcast, o player mostra a pílula **Podcast** desabilitada,
com o título "Podcast deste capítulo em breve" — a interface não quebra.

## Como adicionar os áudios

1. Salve os arquivos nesta pasta com os nomes da tabela (sem acentos, como estão).
2. Rode `npm run build` — a pasta `public/` é copiada para `dist/` automaticamente.
3. Publique (commit + push). Pronto: o player aparece sozinho no capítulo.

Para trocar um áudio depois: substitua o arquivo mantendo o mesmo nome e repita
os passos 2 e 3.

## Notas

- Formato **M4A (AAC)** — toca em todos os navegadores modernos.
- Ao alternar entre Resumo e Podcast, o player pausa a faixa anterior, zera o
  tempo e atualiza a duração exibida — nunca dispara reprodução automática.
- O player aceita velocidade (1x, 1,25x, 1,5x, 2x) e busca pela barra de progresso.