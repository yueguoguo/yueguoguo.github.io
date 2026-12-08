import { SITE } from "@/consts"
import { getPosts } from "@/lib/content"
import rss from "@astrojs/rss"
import type { APIRoute } from "astro"
import { experimental_AstroContainer as AstroContainer } from "astro/container"
import { render } from "astro:content"

export const GET: APIRoute = async ({ site }) => {
  const posts = (await getPosts()).slice(0, 10)
  const container = await AstroContainer.create()
  const items = await Promise.all(posts.map(async (post) => {
    const { Content } = await render(post)
    return {
      title: post.data.title,
      description: await container.renderToString(Content),
      pubDate: post.data.date,
      link: post.data.path,
      customData: `<guid isPermaLink="true">http://yueguoguo.github.io${post.data.path}</guid>`,
    }
  }))

  return rss({
    title: SITE.title,
    description: SITE.description,
    site: site!,
    items,
  })
}
