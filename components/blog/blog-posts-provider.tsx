"use client"

import { createContext, useContext, type ReactNode } from "react"

import type { BlogPost } from "@/lib/blog-data"

const BlogPostsContext = createContext<BlogPost[]>([])

/** Daftar artikel yang sudah terbit, dikirim dari server ke komponen blog. */
export function BlogPostsProvider({ posts, children }: { posts: BlogPost[]; children: ReactNode }) {
  return <BlogPostsContext.Provider value={posts}>{children}</BlogPostsContext.Provider>
}

export const useBlogPosts = () => useContext(BlogPostsContext)
