# Capítulo 7 — Confiança e alucinação analítica
**Quanto você confia no número que a máquina te deu?**
**OBJETIVO:** entender por que a confiança no número sempre foi frágil — e como a IA apenas aumentou a velocidade do estrago — e aplicar o protocolo de verificação de dez minutos antes de qualquer número entrar em reunião.

---

O diretor abre dois sistemas e encontra dois números diferentes para o mesmo indicador. Nenhum dos dois vem acompanhado de prova. Quando isso acontece, a discussão deixa de ser sobre tecnologia e passa a ser sobre confiança. E vale ser honesto desde o começo: a confiança nos dados corporativos sempre foi frágil, muito antes de qualquer assistente de IA entrar no escritório.

Neste capítulo, vamos olhar de frente para essa crise de confiança, desmontar a alucinação analítica — aquele erro que chega bem-vestido, com casa decimal e conclusão firme — e praticar um protocolo de verificação de dez minutos que separa um dado sólido de um chute bem embalado.

Você vai levar daqui quatro sinais claros para desconfiar do erro plausível, quatro checagens rápidas antes de qualquer apresentação e uma regra que a inteligência artificial não muda: a máquina não assina nada; quem assina é você.

---
## Duas telas, dois números
### Se dois sistemas dão dois números para a mesma pergunta, qual deles você levaria para a reunião?

O diretor financeiro abre o novo painel montado pelo assistente de IA. O visual impressiona: dois gráficos limpos, uma conclusão destacada no topo e atualização em tempo real. Ele anota o valor da margem e, por hábito antigo, abre a planilha mestra que usa há seis anos. Os números não fecham: 3,4 pontos de diferença.

Nenhum dos dois está provado naquela mesa, e provar qual sobrevive é exatamente o seu trabalho. O diretor faz a pergunta que vai se repetir cada vez mais na era dos agentes: "qual dos dois está certo?". Quando a sala trava em silêncio, fica claro qual é o problema real. O perigo não está apenas na máquina errar, mas na falta de base para sustentar a **confiança**.

---
## O custo da confiança quebrada
### Se ninguém confia no número, quanto a empresa perde por isso?

Confiança é um ativo com preço real, e a fatura chega por três caminhos diferentes.

O primeiro é o tempo jogado fora. Sempre que dois relatórios discordam, alguém larga a operação para investigar qual está certo. Uma hora de reunião com seis pessoas paradas comparando planilhas consome quase um dia inteiro de trabalho produtivo, sem gerar uma única decisão.

O segundo caminho é a lentidão. Quando a liderança desconfia do dado, ela segura o pé. A campanha atrasa, o estoque não gira no ritmo certo e o ajuste de preço fica para o mês que vem. Esse prejuízo quase nunca aparece em uma linha do balanço, mas pesa na oportunidade que o concorrente aproveitou antes.

O terceiro é o mais arriscado: decidir no escuro mesmo assim. Sem fé no relatório, o gestor escolhe pelo instinto e depois pesca o número que mais combina com a opinião dele para justificar a escolha. É assim que uma empresa aprova um projeto de oito milhões convencida de que "os dados apoiaram". Juntando os três efeitos, fica evidente que confiança não é preciosismo técnico. É infraestrutura básica de decisão, e a IA só consome confiança; ela não consegue fabricar esse ativo sozinha.

---
## A crise de confiança é anterior à IA
### A desconfiança nos números nasceu com a IA — ou só ficou mais rápida?

Antes de colocar toda a culpa nos algoritmos, vale olhar o retrato do mercado. A edição de 2025 do relatório da Precisely com a Drexel University — pesquisa anual publicada em setembro de 2024, ouvindo mais de 550 profissionais de dados e analytics — revelou que **67% não confiam completamente** nos dados que usam para decidir, um salto expressivo frente aos 55% do ano anterior. Mais revelador ainda: apenas **12%** afirmaram que seus dados estão realmente prontos para projetos de IA.

O terreno já era instável. O que a inteligência artificial fez foi acelerar a produção em uma escala inédita. Um relatório errado feito na mão demorava horas para ficar pronto e circulava devagar. Um relatório errado gerado por agente se espalha por cinquenta telas antes mesmo do primeiro café da manhã.

---
## A alucinação analítica tem assinatura
### Como reconhecer uma alucinação analítica antes que ela vire decisão?

Ao contrário da alucinação de texto, que muitas vezes inventa um fato absurdo fácil de flagrar, a alucinação analítica é perigosa porque parece **plausível**. Ela chega bem formatada, com casas decimais, gráfico impecável e uma frase conclusiva cheia de segurança. Quatro sinais costumam denunciá-la:

- **Precisão suspeita.** Um número exato demais ou redondo demais, sem rastro de como foi apurado.
- **Resposta que muda.** A mesma pergunta, feita em dias diferentes, traz resultados diferentes — o sintoma clássico da definição não certificada que vimos no Capítulo 6.
- **Fonte e frescor ausentes.** Ninguém consegue dizer quando a base foi atualizada nem qual processo carregou aquele dado.
- **Plausibilidade excessiva.** O número confirma exatamente o que a sala queria ouvir. Sempre desconfie quando a realidade colabora demais com a torcida.

Desses quatro, o último é o mais traiçoeiro. Um número absurdo faz todo mundo parar e investigar. Um número plausível passa direto, vira decisão e só mostra o estrago meses depois.

---
## Os quatro sinais, com exemplo
### Como os quatro sinais da alucinação analítica aparecem no dia a dia?

A **precisão suspeita** costuma ser a primeira a saltar aos olhos. Um resumo informa que a ruptura subiu 23,7%, com casa decimal, em um indicador que historicamente a empresa só acompanha em números inteiros. Precisão artificial costuma esconder desconhecimento de como o dado nasce.

A **resposta que muda** é a mais frequente na rotina. Você pergunta a margem na segunda e lê 22,7%; repete a pergunta na quinta e recebe 19,4%. A máquina não está tentando enganar ninguém: ela só sorteia, a cada rodada, uma entre várias definições possíveis na base, sem avisar qual usou.

Já a **fonte e o frescor ausentes** passam batidos na pressa do fechamento. Ninguém sabe a data da última carga, o pipeline de origem nem o sistema que gerou a tabela. Número sem linhagem não é dado confiável; é opinião bem diagramada.

Por fim vem a **plausibilidade excessiva**, a armadilha que pega até gente experiente. Quando o resultado confirma de cara a tese favorita da diretoria, o ceticismo abaixa a guarda justamente na hora em que deveria ficar mais atento.

---
## O protocolo de verificação de dez minutos
### Qual é o protocolo de dez minutos que separa um número confiável de um chute bem-vestido?

Nenhum processo zera a chance de erro, mas um ritual simples pega quase tudo antes de o número ir para o telão. São quatro checagens em dez minutos, nesta ordem:

- **Fonte e frescor:** confirme de onde o dado saiu, quando foi carregado e por qual fluxo. Se ninguém souber responder, o número fica fora da pauta.
- **Definição certificada:** valide se a conta respeita a regra oficial do Capítulo 6. Se divergir, o problema é de governança, não de cálculo.
- **Amostra manual:** pegue um recorte pequeno e confira direto na ponta, seja numa nota, num extrato ou na planilha de origem. O furo aparece na amostra muito antes de explodir no consolidado.
- **Cruzamento:** verifique se o resultado para de pé em um segundo sistema independente. Quando duas fontes distintas convergem, o nível de confiança sobe na hora.

Um analista experiente que gasta dez minutos nessa conferência vale mais para a empresa do que dez pessoas publicando telas em dez segundos. O custo de corrigir uma decisão errada sempre foi maior do que o custo de checar antes.

---
## A regra que a IA não revoga
### Se a máquina erra com confiança, o que continua sendo só seu?

Cole Nussbaumer Knaflic, fundadora do storytelling with data, reforça em 2026 um princípio que resume este capítulo inteiro: nunca apresente um gráfico que você não consiga explicar. A regra sempre existiu; a diferença é que hoje ficou fácil demais gerar um gráfico impecável sem entender a conta por trás dele — e cair na tentação de colocá-lo no slide.

A responsabilidade não trocou de dono. Se o seu nome está na apresentação, o seu critério está respondendo por cada linha ali. A máquina não assina. Você assina.

---
## Da Minha Trajetória
**OS TRÊS SLIDES E A PERGUNTA QUE SEMPRE VEM**

Em 2022, na Stanley Black & Decker, levei uma apresentação ao board resumida em apenas três slides. Ali confirmei uma lição que carrego até hoje: depois que um número aparece na tela, ninguém pergunta se o layout ficou bonito. A primeira pergunta é sempre "de onde veio isso?".

Por isso criei o hábito de nunca colocar um indicador no slide sem trazer ao lado a definição, a fonte e o limite daquela leitura. Quando a cobrança vinha — e ela sempre vinha — a resposta já estava ali, visível, e a reunião avançava para a decisão. Quando faltava esse lastro, o encontro descambava para uma caça às bruxas sobre o dado, e a confiança da sala evaporava antes mesmo da conclusão.

**Conexão com o capítulo:** confiança não nasce só de acertar a conta. Nasce de conseguir explicar fonte, método e limite em trinta segundos, sem pedir socorro. E isso nenhuma IA entrega no seu lugar.

---
## IA em Ação — como a máquina acelera esta etapa

- **Cético de plantão:** peça ao modelo para desmontar o seu próprio número com um comando direto: "liste dez motivos pelos quais este resultado pode estar errado". Metade será ruído; a outra metade vira o seu roteiro de auditoria.
- **Reconciliação entre sistemas:** agentes comparam o mesmo indicador em duas bases diferentes e já destacam divergências de fórmula ou janela de datas.
- **Detector de mudança de resposta:** repita a mesma pergunta em dias diferentes e compare o retorno. Se o número oscilar sem motivo operacional, você flagrou uma brecha de definição.
- **Limite crítico:** o carimbo final continua humano. A máquina ajuda a levantar suspeitas mais depressa, mas não carrega a responsabilidade pela decisão.

## Como responderia?
*Pergunta para você: O que é alucinação analítica — e por que ela é mais perigosa que o absurdo? (na seção "Como reconhecer uma alucinação analítica antes que ela vire decisão?")*
*Pergunta para você: Quais são as quatro checagens do protocolo de verificação de dez minutos? (na seção "Qual é o protocolo de dez minutos que separa um número confiável de um chute bem-vestido?")*
*Pergunta para você: Por que "máquina não assina, você assina" muda a sua rotina de trabalho? (na seção "Se a máquina erra com confiança, o que continua sendo só seu?")*

---
## O que vamos ver no próximo capítulo?

Se a confiança é o ativo mais valioso, o excesso de volume é o jeito mais rápido de diluí-lo. O Capítulo 8 entra no terreno do BI slop — o lixo analítico com cara de relatório sério — e mostra como funciona a economia da atenção da diretoria. Você vai sair de lá com o teste de uma linha que decide o que realmente merece ser publicado.

## Referências
[1] Precisely + Drexel University LeBow College of Business. *Data Integrity Trends and Insights — 2025 Outlook*. 09/2024. precisely.com.
[2] Knaflic, Cole Nussbaumer. "Data storytelling in the age of AI: what humans still do best". storytelling with data, 23/04/2026.
[3] ThoughtSpot. "ThoughtSpot launches four BI agents that work as a team to deliver modern analytics" (Spotter: "shows every step and returns the same number every time"). 2025.
[4] Relato do autor: apresentação ao board em 2022 (descrito em *Desvendando o Mundo da Análise de Dados*, 2026).
