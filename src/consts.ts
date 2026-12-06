import type { SvgComponent } from "astro/types"
import Email from "@/assets/icons/email.svg"
import GitHub from "@/assets/icons/github.svg"
import RSS from "@/assets/icons/rss.svg"
import Link from "@/assets/icons/link.svg"

export const SITE = {
  title: "Thinkloud",
  description: "Le Zhang writes about applied AI, system design, and how teams make decisions.",
  locale: "en-US",
  dir: "ltr",
  defaultPageImage: "/images/prof_pic_le.jpg",
  defaultPostImage: "/images/prof_pic_le.jpg",
} as const

export const NAVIGATION = [
  { href: "/writing", label: "Posts" },
  { href: "/news", label: "News" },
  { href: "/links", label: "Links" },
]

export const SOCIALS: { href: string; label: string; icon: SvgComponent }[] = [
  { href: "https://github.com/yueguoguo", label: "GitHub", icon: GitHub },
  { href: "https://www.linkedin.com/in/yueguoguo1024/", label: "LinkedIn", icon: Link },
  { href: "mailto:yueguoguo1024@gmail.com", label: "Email", icon: Email },
  { href: "/feed.xml", label: "RSS", icon: RSS },
]
