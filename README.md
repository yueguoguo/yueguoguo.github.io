# Thinkloud

Le Zhang’s personal site, built with [Astro Erudite](https://github.com/jktrn/astro-erudite) v2.0.1 at upstream commit `1926b88c`.

## Preview

Use Node 24 and Bun.

```sh
bun install --frozen-lockfile
bun run dev
```

Run `bun run build` to type-check and generate the static site in `dist/`.

Posts live in `src/content/blog/`. The `path` field sets each post’s public URL, including existing links inherited from Jekyll. News lives in `src/content/news/` with snapshots in `src/assets/news/`, and public images stay under `public/images/`.

## GitHub Pages

The preview branch and PRs targeting `master` build and upload a static artifact. Production deployment is reserved for pushes to `master` after the repository’s Pages source is set to **GitHub Actions**.
