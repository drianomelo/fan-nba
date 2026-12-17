# Dados da NBA

O NBA Fan consulta a [BALLDONTLIE](https://nba.balldontlie.io/) no servidor. Os serviços ficam em [src/lib/balldontlie/services](../src/lib/balldontlie/services). Para desenvolver componentes sem chave ou sem conexão, use as [amostras locais](#amostras-locais).

## Configuração

1. Obtenha uma chave gratuita no [painel da BALLDONTLIE](https://app.balldontlie.io/).
2. Se ainda não houver um `.env.local` na raiz, copie o [modelo](../.env.example) para esse arquivo. Preserve as configurações existentes.
3. Preencha as duas variáveis e reinicie o servidor com `pnpm dev`.

```dotenv
BALLDONTLIE_API_URL=https://api.balldontlie.io/v1
BALLDONTLIE_API_KEY=
```

Use a URL sem barra final. Guarde a chave apenas no servidor, sem prefixo `NEXT_PUBLIC_`. O Git ignora `.env.local`. Mantenha o valor da chave vazio em `.env.example`.

O [cliente HTTP](../src/lib/balldontlie/client.ts) envia a chave diretamente no cabeçalho `Authorization`, sem `Bearer`. Ele rejeita redirecionamentos, limita a requisição a 10 segundos e valida o JSON com Zod. Configuração ausente, falha de rede, resposta HTTP fora de 2xx, JSON inválido ou erro de validação interrompem a consulta.

## Consultas e cache

Importe os serviços em código de servidor. Cada função com `use cache` reutiliza o resultado de chamadas com os mesmos argumentos. Os intervalos são de revalidação e dependem da disponibilidade do cache.

| Função | Endpoint GET | Retorno | Revalidação |
| --- | --- | --- | --- |
| `getTeams()` | `/teams` | Lista completa de equipes | 1 semana |
| `getActiveTeams()` | Reutiliza `getTeams()` | Franquias com conferência East ou West | Mesma da lista completa |
| `getPlayers({ search, cursor, perPage })` | `/players` | Jogadores e metadados | 1 dia |
| `getGames({ date, season, teamId, cursor, perPage })` | `/games` | Partidas e metadados | 1 hora |

Todos os parâmetros são opcionais. A busca de jogadores remove espaços nas extremidades. O serviço de partidas envia `date` (`AAAA-MM-DD`), `season` e `teamId` como `dates[]`, `seasons[]` e `team_ids[]`. O intervalo de uma hora é adequado para consultar o calendário, mas pode deixar placares em andamento desatualizados.

### Paginação

O padrão é 25 itens por página. O [limite do fornecedor](https://nba.balldontlie.io/#pagination) é 100. Os serviços repassam `perPage` sem limitar o valor. Para avançar, mantenha os filtros e use o cursor devolvido pela API. Pare se ele vier nulo ou ausente. Ao mudar os filtros, recomece sem cursor.

```ts
import { getPlayers } from "@/lib/balldontlie/services/players.service";

const filters = { search: "George", perPage: 5 };
const firstPage = await getPlayers(filters);
const cursor = firstPage.meta.next_cursor;
const nextPage = cursor == null
  ? null
  : await getPlayers({ ...filters, cursor });
```

## Limites e qualidade dos dados

O [plano gratuito](https://nba.balldontlie.io/#account-tiers) permite cinco requisições por minuto por chave. Cada combinação nova de filtros pode consumir uma requisição. O cliente propaga o erro HTTP 429 e não faz novas tentativas automaticamente. Aguarde a renovação da cota. Uma página pré-renderizada que chama os serviços também pode consumir cota durante o build.

- **Times.** A amostra teve 89 registros, incluindo equipes internacionais e históricas. O filtro selecionou 15 franquias por conferência. A sigla `WAS` apareceu duas vezes. Veja os critérios no [ADR 0001](./adr/0001-filtragem-de-franquias-ativas.md).
- **Jogadores.** A listagem inclui registros históricos. O endpoint exclusivo de ativos exige outro plano. Campos do draft podem ser nulos. A resposta analisada não trouxe fotos.
- **Partidas.** Consulte `status_state` para distinguir um jogo agendado de um placar zerado. Preserve a diferença entre zero e `null` nos períodos. Use `datetime` para converter o horário UTC e `date` para a data de referência da partida.
- **Estatísticas.** O plano gratuito não inclui estatísticas individuais por jogo, médias por temporada nem lesões. O [conjunto histórico de 2010 a 2024](https://github.com/NocturneBear/NBA-Data-2010-2024) declara licença MIT no repositório. A cobertura anunciada termina em 2024. Antes de redistribuir os dados, verificar a origem, as permissões sobre os CSVs e a frequência de atualização. Nenhuma fonte complementar foi adotada.

## Amostras locais

As [fixtures](../src/lib/balldontlie/fixtures) são exemplos para testes, sem garantia de refletir elencos ou resultados reais. Importe-as diretamente. Os serviços sempre consultam o fornecedor quando não encontram dados em cache.

```ts
import { teamsFixture } from "@/lib/balldontlie/fixtures/teams.fixture";
import { teamsResponseSchema } from "@/lib/balldontlie/schemas/team.schema";

const teams = teamsResponseSchema.parse({ data: teamsFixture });
```

Para jogadores e partidas, envolva os objetos em `{ data: [fixture], meta: { per_page: 1 } }` antes de validar com `playersResponseSchema` ou `gamesResponseSchema`. Para validar apenas um registro, use `playerSchema` ou `gameSchema`.

Confira os campos de draft nulos em `playerWithoutDraftFixture` e os períodos nulos em `scheduledGameFixture`. Em jogos finalizados, some os quartos e as prorrogações disputadas de cada lado e compare com o placar final. Os schemas validam os tipos dos campos, mas não conferem essa soma.
