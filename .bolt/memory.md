# Project memory

## Product intent & audience

- PartVault: spare-parts (electrical) inventory management app. Modules: Dashboard, Spare Parts catalog, Smart Search, Purchase Tracking, Import/Export.
- Bilingual English/Arabic; Arabic mode sets `dir="rtl"` globally.

## Brand personality & voice

- Professional, operational tooling tone; Arabic responses supported (e.g. ai-chat detects Arabic input).

## Visual design & UX direction

- Airy white surfaces, soft grey panels, cobalt blue accent, geometric typography, rounded cards, generous spacing.
- Lucide React icons; restrained transitions; visible focus/hover states; responsive across desktop/tablet/mobile.
- RTL conventions (confirmed fixes):
  - Directional chevrons flip via `html[dir='rtl'] ... svg { transform: scaleX(-1) }`.
  - No uppercase/letter-spacing on Arabic text (clipping); relaxed line-height for pills/table headers.
  - Identification codes (indent/SP/SAP) rendered LTR inside RTL via `.code-cell { direction: ltr }`.
- Spare Parts list supports two view modes: card view (image, name, quantity, status, location, ID numbers; responsive grid) and detailed table view. Detailed view is the default to preserve prior layout. A toggle switches modes; search, sort, edit, delete work in both.

## Decisions, constraints & rationale

- Supabase is the single source of truth (catalog, stock, locations, suppliers, cart, checkout, orders); typed data-access modules; no mock data; pagination/indexed filters sized for 50k+ parts.
- Auth removed (2026-12, user request): app opens directly with shared public access; RLS opened for shared catalog/purchases read+write. Role infrastructure kept in DB (`public.users.role`) but User Management hidden; no code depends on an auth session (image-upload flows audited). Accepted tradeoff: anyone reaching the app can modify data.
- `ai-chat` edge function (supabase/functions/ai-chat): proxies OpenAI (gpt-4o-mini), needs `OPENAI_API_KEY` secret; queries spare_parts + purchase_orders under caller's JWT so RLS applies.
- View-mode toggle on Spare Parts built as part of the existing page; all labels via translation system.

## Open questions & assumptions

- Auth was disabled rather than deleted; roles/RLS helpers remain in DB if the user ever requests sign-in again.
- Security of open public write access unaddressed — flag if user later reports data changes or wants protection.
- Whether the view-mode preference should persist (localStorage) is unresolved; currently resets per session.