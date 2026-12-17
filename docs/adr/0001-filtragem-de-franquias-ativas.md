# ADR 0001 — Filtragem de franquias ativas da NBA

## Status

Aceita

## Contexto

A página de times deve exibir apenas as franquias que disputam a NBA atualmente. O endpoint [GET /v1/teams da BALLDONTLIE](https://nba.balldontlie.io/#get-all-teams) também retorna equipes históricas e internacionais. A resposta analisada não contém um campo que indique se a franquia está ativa.

## Evidências

Na consulta sem parâmetros realizada no Postman em 16/12/2026, recebemos 89 registros.

| Valor de `conference` | Registros |
| --- | ---: |
| `East` | 15 |
| `West` | 15 |
| Quatro espaços em branco | 59 |

As 30 equipes com conferência `East` ou `West` correspondiam à [lista oficial de franquias da NBA](https://www.nba.com/teams) na data da consulta. Entre os demais registros estavam o Washington Capitols, equipe histórica, e o London Lions, equipe internacional.

Uma string com espaços é avaliada como verdadeira em JavaScript. Por isso, `filter((team) => team.conference)` manteria todos os 89 registros da amostra.

## Alternativas consideradas

- **Intervalo de IDs.** A API não garante que os IDs de 1 a 30 sempre identificarão as franquias ativas.
- **Lista de abreviações.** O Washington Wizards (ID 30) e o Washington Capitols (ID 42) compartilham a sigla `WAS`. Uma lista que aceitasse `WAS` incluiria ambos. A sigla `MTA` também apareceu em dois registros.
- **Conferência.** Comparar o campo com os dois valores conhecidos selecionou as franquias esperadas em uma única consulta, sem manter uma lista paralela de siglas.

## Decisão

No MVP, vamos buscar os times em uma única requisição e filtrar a resposta no servidor antes de enviar a lista à página de times.

```ts
const activeTeams = teams.filter(
  (team) => team.conference === "East" || team.conference === "West"
);
```

O filtro vale para a listagem de franquias ativas. Os registros excluídos dessa lista não serão classificados automaticamente como franquias históricas da NBA.

## Consequências

### Positivas

- A mesma resposta permite montar a lista completa e filtrar por conferência na interface sem novas requisições.
- A regra independe da ordem dos registros, da numeração dos IDs e da exclusividade das siglas.

### Negativas

A conferência é um indicador indireto de atividade. Se a API atribuir uma conferência a uma equipe histórica ou deixar de informá-la para uma franquia ativa, a lista poderá ficar incorreta mesmo que continue com 30 equipes.

## Como validar e quando revisar

Ao criar os testes, incluir na amostra local equipes das duas conferências, registros com espaços em branco e os dois times com a sigla `WAS`. Verificar que o filtro inclui o Wizards e exclui o Capitols.

Ao atualizar a amostra, comparar os nomes das equipes selecionadas com a lista oficial da NBA. As contagens acima servem como referência da consulta, sem limitar o resultado a 30 itens. Revisar a decisão se houver divergências, mudanças na composição da liga ou um indicador oficial de atividade na API.
