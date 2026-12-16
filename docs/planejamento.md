# NBA Fan

Portal em português para explorar times, jogadores e partidas da NBA. A primeira entrega permite encontrar um time e consultar seu perfil com dados reais, sem serviços pagos.

## Como trabalhar

- O desenvolvedor implementa. O mentor prepara as issues, orienta e revisa. Programação em dupla quando solicitada.
- Código, nomes de branches e commits em inglês. Interface, documentação, issues e descrições de PR em português. Centralizar textos para facilitar a futura tradução.
- Partir de main, abrir uma branch por tarefa e enviar um PR com o que mudou, como testar e a issue relacionada. Incluir capturas quando houver mudanças visuais.
- Antes de integrar, revisar o diff, executar as verificações disponíveis e conferir se nenhum segredo foi incluído.

## Primeira entrega

### 01 — Preparar a aplicação

Branch `chore/bootstrap-next-app` · Commit sugerido `chore: bootstrap Next.js application`

- [ ] Usar Next.js com App Router, src/, TypeScript estrito, ESLint, Tailwind e pnpm. Gerar em uma pasta temporária separada para preservar os documentos e o Git existentes. Trazer apenas os arquivos da aplicação, sem .git, node_modules ou .next.
- [ ] Definir o idioma do documento como pt-BR e mostrar NBA Fan na página inicial.
- [ ] Conferir se .env.local está ignorado e versionar pnpm-lock.yaml.
- [ ] Documentar a inicialização no README e verificar pnpm dev, pnpm exec eslint ., pnpm exec tsc --noEmit e pnpm build.

Na revisão, explicar se a página inicial precisa de 'use client' e por quê.

### 02 — Validar uma fonte gratuita de dados

- [ ] Testar times e jogadores da BALLDONTLIE no servidor. Registrar limites, campos ausentes e como distinguir franquias atuais das históricas.
- [ ] Documentar quais estatísticas exigem outra fonte e avaliar licença e atualização antes de escolher um conjunto histórico.
- [ ] Manter a chave fora do navegador e do Git. Prever uma amostra local para testes sem consumir cota.

### 03 — Listar as franquias atuais

- [ ] Validar a resposta externa e separar o modelo usado pela tela dos campos da API.
- [ ] Mostrar as 30 franquias atuais, com busca local por nome e filtro por conferência.
- [ ] Cobrir carregamento, falha e busca sem resultados. Testar os filtros e a navegação pelo teclado.

### 04 — Abrir o perfil de um time

- [ ] Criar /teams/[slug] com nome, cidade, conferência e divisão.
- [ ] Permitir acesso direto à URL, tratar time inexistente e oferecer retorno à lista.
- [ ] Conferir em celular e desktop e testar o fluxo da lista até o perfil.

## Próximas entregas

Busca e perfis de jogadores, estatísticas com temporada e fonte identificadas, comparação entre atletas e [ideias para o portal](../IDEIAS.md).
