# SCC Chamados · landing page

Next.js (App Router) + TypeScript + Tailwind CSS v4 + Three.js.

## Rodar

Requer Node.js 20 ou mais novo.

```bash
npm install
npm run dev
```

Abra http://localhost:3000. As fontes vêm do Google Fonts (`next/font`), então a primeira execução precisa de internet.

Outros comandos: `npm run build` e `npm start` (versão de produção).

## Modo demonstração e backend

Sem a variável `API_URL`, a página usa os planos e avaliações de exemplo (`src/data`) e os formulários respondem com sucesso sem enviar nada.

Para conectar o backend, copie `.env.example` para `.env.local` e preencha `API_URL`. O backend precisa expor:

| Método | Rota       | Corpo / resposta |
|--------|------------|------------------|
| GET    | `/plans`   | `[{ id, name, tag, monthly, highlight, features: string[] }]`. `monthly: null` mostra "Sob consulta". |
| GET    | `/reviews` | `[{ id, name, company, rating, text, createdAt }]`, só as aprovadas. |
| POST   | `/reviews` | `{ name, company, rating, text, consent }`. Qualquer 2xx é sucesso. |
| POST   | `/contact` | `{ name, email, phone, company, plan, billing, message, consent }`. Qualquer 2xx é sucesso. |

O navegador nunca chama o backend direto. Os formulários enviam para `/api/reviews` e `/api/contact` (pasta `src/app/api`), que validam os dados e repassam ao backend. Assim a URL da API fica no servidor e não precisa de CORS.

As avaliações novas não aparecem na hora: o backend deve guardá-las para moderação.
