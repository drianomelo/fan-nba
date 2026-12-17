# HoopBase

O torcedor chega para conferir os jogos de hoje, assistir aos melhores momentos e acompanhar a corrida pelo MVP. A tela inicial define o estilo das páginas seguintes, inclusive a listagem de franquias da issue #3.

[Home V2 para desktop](docs/design/home-desktop-v2.png) · [Home V2 para celular](docs/design/home-mobile-v2.png)

As imagens são referências de composição geradas por IA. Escudos, fotos, estatísticas e rankings são ilustrativos. Construa a interface com HTML, texto e imagens independentes. Use material autorizado na publicação.

## Identidade

- Escreva **HoopBase**, com Hoop em azul-marinho e Base em azul institucional. Use a meia quadra com ponto vermelho como referência para o símbolo.
- Tema claro. O destaque combina fundo prateado, nome da franquia em escala grande, linhas finas da quadra, atleta em primeiro plano e uma faixa de estatísticas sobre a foto. O nome do atleta deve identificar os números.
- Use a cor da franquia para um detalhe no destaque. Mantenha as ações e a navegação nas cores do HoopBase.
- Prefira títulos retos, espaços generosos e separadores finos. Reserve sombra para elementos sobrepostos. Evite envolver cada seção em um cartão.

## Tokens iniciais

Os valores são ajustáveis. Preserve o significado dos nomes ao experimentar outras cores e fontes.

| Token CSS | Valor inicial | Uso |
| --- | --- | --- |
| `--background` | `#E4E8EF` | Fundo prateado |
| `--surface` | `#FFFFFF` | Navegação e placares |
| `--foreground` | `#0B1930` | Títulos e texto |
| `--muted` | `#526078` | Informações secundárias |
| `--primary` | `#1D428A` | Azul NBA para ação principal e faixa de estatísticas |
| `--primary-hover` | `#16346E` | Ação sob o ponteiro |
| `--live` | `#C8102E` | Vermelho NBA para indicador acompanhado de texto |

Teste Manrope para leitura e Plus Jakarta Sans para títulos. Compare os números com e sem Barlow Condensed antes de adotar a terceira família. Use algarismos tabulares em placares. Comece com espaçamentos de 4, 8, 12, 16, 24, 32 e 48 px. Use margens laterais de 16 px no celular e 32 a 64 px em telas maiores.

## Sequência de implementação

1. **Base visual.** Atualize metadados, fontes, cores e a assinatura de texto. Confira acentos, pontuação e contraste com o sistema operacional em tema escuro. Mantenha o nome técnico do repositório.
2. **Navegação.** Cabeçalho horizontal no desktop. No celular, marca e favoritos no topo e barra inferior com ícones e rótulos. Reserve espaço para a barra e a área segura. Só ative destinos existentes. Destaque a rota com `aria-current="page"`.
3. **Jogos do dia.** Comece pelas três amostras de partidas. Mostre horário para agendadas e resultado para finalizadas. A rolagem deve ficar restrita à faixa. Inclua seleção de data, dia sem jogos, erro e carregamento.
4. **Destaque.** No desktop, posicione o atleta entre a chamada e o ranking. No celular, coloque as estatísticas em faixa única abaixo da chamada. Sem números confirmados, omita a faixa. Sem vídeo, omita o link. Proteja a legibilidade com nomes longos.
5. **MVP e vídeos.** Mostre cinco posições no desktop e três no celular. Identifique fonte e data do ranking. Só mostre variação quando houver edição anterior. Vídeos devem ter título e destino identificáveis.
6. **Dados.** Substitua as amostras de jogos pelo serviço do servidor. Confira [as limitações da API](docs/api.md). A revalidação atual de uma hora não sustenta placar ao vivo. Até haver fontes verificadas para rankings, vídeos e estatísticas, mantenha exemplos identificados apenas em desenvolvimento.
7. **Personalização futura.** Comece com o destaque editorial. Quando houver favoritos, priorize vídeo do jogador, depois do time e, por fim, o destaque geral. Avalie preferências locais antes de adicionar contas.

## Revisão

Compare a tela com as referências em 390 e 1440 px. Verifique também 320 e 768 px, zoom de 200%, foco visível, uso por teclado, redução de movimento e ausência de rolagem horizontal na página. Confira se o leitor de tela anuncia um único placar por jogo e se a barra inferior não cobre o último vídeo.
