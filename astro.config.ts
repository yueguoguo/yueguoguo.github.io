import { copyFile } from "node:fs/promises"
import { defineConfig } from "astro/config"
import sitemap from "@astrojs/sitemap"
import { satteri } from "@astrojs/markdown-satteri"
import {
  blockExpressiveCode,
  inlineExpressiveCode,
} from "./src/lib/expressive-code"
import { temmlMath } from "./src/lib/math"
import { calloutDirective } from "./src/lib/callout"
import { externalLinks } from "./src/lib/external-links"
import { headingAnchors } from "./src/lib/heading-anchors"

export default defineConfig({
  site: "https://yueguoguo.github.io",
  trailingSlash: "always",
  redirects: {
    "/about/": "/",
    "/bio/": "/",
    "/blog/": "/writing/",
    "/contact/": "/",
    "/links/": "/",
    "/portfolio/": "/work/",
    "/thanks/": "/",
    "/page2/": "/writing/",
    "/page3/": "/writing/",
    "/page4/": "/writing/",
    "/page5/": "/writing/",
    "/page6/": "/writing/",
  },
  compressHTML: true,
  integrations: [
    sitemap({
      filter: (page) =>
        !/\/(?:about|bio|blog|contact|links|portfolio|thanks|page[2-6])\/$/.test(page),
    }),
    {
      name: "legacy-sitemap",
      hooks: {
        async "astro:build:done"({ dir }) {
          await copyFile(new URL("sitemap-index.xml", dir), new URL("sitemap.xml", dir))
        },
      },
    },
  ],
  markdown: {
    syntaxHighlight: false,
    processor: satteri({
      features: { directive: true, math: true },
      mdastPlugins: [calloutDirective, inlineExpressiveCode, temmlMath],
      hastPlugins: [
        externalLinks,
        blockExpressiveCode,
        headingAnchors,
      ],
    }),
  },
})
