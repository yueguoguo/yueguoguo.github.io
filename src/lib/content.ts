import { SITE } from "@/consts"
import { getCollection } from "astro:content"

export const pageTitle = (title: string) => `${title} | ${SITE.title}`

export async function getPosts() {
  const posts = await getCollection("blog", ({ data }) => !data.draft)
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
}

export async function getNews() {
  const news = await getCollection("news")
  return news.map(({ data }) => data)
    .sort((a, b) => b.date.getTime() - a.date.getTime())
}
