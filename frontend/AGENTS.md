<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## BGнаучи
- The Django backend on Azure stays the source of truth; the browser calls it only through the `/api/bg/*` proxy route (src/routes/api/bg/$.ts) so no CORS changes are needed on the backend.
- Ported Next.js pages live in src/bg/pages and are mounted by thin route files; they use the shims in src/bg/lib/navigation.ts and src/bg/components/AppLink.tsx instead of next/* APIs.
- Theme: src/styles.css re-tints Tailwind's slate/blue palettes to the logo-derived navy/azure theme so ported pages follow it; new code uses the semantic tokens (ink, ember, teal, sun, paper), with legacy ember names retained only as aliases for azure.
- Math uses src/bg/components/Katex.tsx, not react-katex (its CommonJS build breaks SSR).
