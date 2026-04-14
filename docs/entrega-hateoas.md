# Entrega - HATEOAS

Fiz a parte do HATEOAS que tava no `hateoas.md`.

## O que fiz

Criei os arquivos da pasta `src/shared/infra/hateoas/` seguindo o doc:

- `hateoas.types.ts`
- `hateoas-list.decorator.ts`
- `hateoas-item.decorator.ts`
- `hateoas.interceptor.ts`
- `index.ts`

Registrei o interceptor global no `app.module.ts` usando `APP_INTERCEPTOR` (assim o Nest injeta o `Reflector` sozinho).

Depois apliquei no módulo `enrollment`:

- O repositório agora faz paginação (`LIMIT/OFFSET` + `COUNT`) e devolve `{ data, total, page, limit }`.
- O service recebe `page` e `limit` e devolve `PaginatedResult<EnrollmentDto>`. Criei também um `findById` pra usar na rota nova.
- No controller coloquei:
  - `@HateoasList` no `GET /enrollments/class-offering/:classOfferingId` com `page` e `limit` nos query params.
  - Nova rota `GET /enrollments/:id` com `@HateoasItem`.
  - `POST` e `DELETE` ficaram sem decorator (o doc fala pra não colocar).
  - O link `cancel` só aparece quando o status é `active` (link condicional).

## O que não fiz

- Não coloquei `@RequirePermissions` igual o exemplo do doc porque o projeto ainda não tem essa parte de permissões. Ia ter que criar coisa a mais.
- Não apliquei nos outros módulos, só no `enrollment`, porque os outros são dos colegas.
- Não rodei `tsc` pra validar porque não tem `node_modules` instalado aqui. Roda `npm install` e `npm run build` pra conferir.

## Como testar

```
GET /enrollments/class-offering/<id>?page=1&limit=10
GET /enrollments/<id>
POST /enrollments
DELETE /enrollments/<id>
```

Os dois primeiros vêm com `_links`, os outros dois passam normal.
