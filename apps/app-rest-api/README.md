## Getting Started

First, run the development server:

```bash
yarn app-rest-api:run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Codegen

### GraphQL

- Write queries in `libs/queries`
- Run `yarn app-rest-api:run gql:codegen`
- Run `yarn format`

### Swagger

- Add models to `libs/models`
- Run `yarn app-rest-api:run openapi:yaml`
- Run `yarn format`
