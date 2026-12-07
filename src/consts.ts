import Email from "@/assets/icons/email.svg"
import GitHub from "@/assets/icons/github.svg"
import RSS from "@/assets/icons/rss.svg"
import Link from "@/assets/icons/link.svg"

export const SITE = {
  title: "thinkloud",
  description: "Le Zhang writes about applied AI, system design, and how teams make decisions.",
  locale: "en-US",
  dir: "ltr",
} as const

export const NAVIGATION = [
  { href: "/writing", label: "Posts" },
  { href: "/news", label: "News" },
  { href: "/work", label: "Work" },
]

export const SOCIALS = {
  github: { href: "https://github.com/yueguoguo", icon: GitHub },
  linkedin: { href: "https://www.linkedin.com/in/yueguoguo1024/", icon: Link },
  scholar: { href: "https://scholar.google.com/citations?user=6I81Y9wAAAAJ&hl=en", icon: Link },
  email: { href: "mailto:yueguoguo1024@gmail.com", icon: Email },
  rss: { href: "/feed.xml", icon: RSS },
}
