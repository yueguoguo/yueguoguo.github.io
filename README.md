# Thinkloud

Le Zhang’s personal site. It uses Jekyll and al-folio v1.2 (`al_folio_core` 1.0.15).

## Preview locally

Using Ruby 3.3.8 and Bundler, run:

```sh
bundle install
bundle exec jekyll serve
```

Open [localhost:4000](http://localhost:4000). Essays live in `_posts/` and dated updates in `_news/`.

## GitHub Pages

The Pages workflow builds on pull requests targeting `master` and uploads a preview artifact on branch builds. It deploys on pushes to `master` once the repository’s Pages source is set to **GitHub Actions**.
