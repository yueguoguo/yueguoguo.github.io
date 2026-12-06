# Thinkloud

Le Zhang’s personal site, built with [Astro Erudite](https://github.com/jktrn/astro-erudite) v2.0.1 at upstream commit `1926b88c`.

## Preview

Use Node 24 and Bun.

```sh
bun install --frozen-lockfile
bun run dev
```

Run `bun run build` to type-check and generate the static site in `dist/`.

Posts live in `src/content/blog/`. The `path` field sets each post’s public URL, including existing links inherited from Jekyll. Add future news as Markdown in `src/content/news/`, with a title, date, description, image path, image alt text, and an optional link. Store snapshots in `src/assets/news/` and link to them from the Markdown front matter. Public article images stay under `public/images/`.

Add Work entries as Markdown in `src/content/work/`. Set a title and optionally a period, link, summary, and snapshot with alt text in the front matter. Write the full project description in the Markdown body.

## GitHub Pages

The preview branch and PRs targeting `master` build and upload a static artifact. Production deployment is reserved for pushes to `master` after the repository’s Pages source is set to **GitHub Actions**.
