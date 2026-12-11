# UPSC Prep Hub — standing instructions for Claude

**Every time you change anything in this project, you MUST also record it in the in-app "Updates" section:**

1. Open `js/12-updates.js`.
2. Add one new entry at the **top** of the `UPDATES` array (newest first). Never edit or remove old entries.
   `{ id:'YYYY-MM-DD-a', date:'YYYY-MM-DD', tag:'Data'|'New'|'Fix'|'Design', title:'short headline', points:['plain-language bullet', …] }`
3. Write for the student (what they will see / what changed), not for developers. Updates show **only** in
   Profile icon → Updates; do not add banners or toasts elsewhere.
4. Bump the `?v=` cache number on every changed file's `<link>`/`<script>` tag in `index.html`.

Other notes
- Mains Revision PYQ + theme data: `MAINS_PRESET` at the top of `js/04-mains-revision.js` (chapter = `{id,name,theme?,pyqs:[[year,marks,question,topic?]]}`).
  Keep a chapter's `id` stable so users' progress/notes survive; PYQs/themes are static and re-attached by id on load.
- Society (GS I) and Governance (GS II) chapters are reconciled for each user by `reconcileCore()` in the same file.
- Updates-read state is kept in `localStorage` (`upscUpdatesSeen`).
