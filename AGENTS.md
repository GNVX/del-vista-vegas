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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Media (photos, film) are CDN assets referenced via src/assets/*.asset.json `.url`; why: keeps repo small.
- Scroll reveals use the `.reveal` class + IntersectionObserver in the shared property page, honoring reduced motion; why: one simple animation system across presentations.
- Listing photos live in src/assets/photos/NN-room-label pointers, loaded with import.meta.glob; why: preserve source labels and stable photo identities.

- Keep source-photo indices stable and use a separate priority list for the gallery; why: room selections must not change when presentation order changes.
- Keep the static kitchen inset independent of slideshow state, anchored upper-right below navigation, and reserve vertical space above hero copy; why: photo changes must not replace the inset or overlap the title.
- Centralize stable source-index carousel selections in photo-selection.ts; why: exclusions and ordering must apply consistently to both designs and their gallery counts.
- Original, V2, V3 and V4 routes share PropertyPage and the same CDN film pointer; why: alternate designs must not fork listing facts or regenerate the film.
- Gate alternate designs through PropertyPage's version prop and use RoomTour with shared room data; why: alternate navigation and editorial presentation must not alter the original page.
- Render the shared design switcher as a sticky, in-flow navigation using typed links and aria-current; why: visitors can compare every presentation without covering hero content or losing the active-page indication.
- Scope V4 materials and motion to `.property-v4` in the global stylesheet; why: architectural presentation changes must not restyle the earlier designs.
- Property facts share verified values but branch their composition by presentation version; why: comparing designs requires distinct anatomy, not just color swaps.
- Keep GitHub Pages in a separate static build configuration, prerender every property route, and use Vite's BASE_URL for router and public assets; why: repository-subpath hosting must work without changing the Lovable server target.
- Resolve asset pointers to the public published media origin only in the GitHub build; why: GitHub Pages cannot serve Lovable's relative media endpoint and original asset identities must remain unchanged.
