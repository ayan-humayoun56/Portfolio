'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import {
  fadeUp,
  fadeUpScale,
  fadeInBlur,
  sectionLabel,
  staggerContainer,
  cardVariants,
} from '@/lib/animations';

interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
}

const posts: BlogPost[] = [
  {
    slug: 'hello-world',
    title: 'Hello World: Why I Started This Blog',
    excerpt:
      'A brief introduction to this blog, what I plan to write about, and why I think documenting my research journey matters.',
    date: 'June 2026',
    readTime: '3 min read',
    tags: ['personal', 'meta'],
  },
];

export default function BlogPage() {
  return (
    <div className="page-top">
      <section className="section-padding">
        <div className="container-main mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Link
              href="/"
              className="mb-8 inline-flex items-center gap-1 text-sm text-text-tertiary transition-colors hover:text-text-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back
            </Link>
          </motion.div>
          <div className="grid gap-6 md:gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <motion.p
                variants={sectionLabel}
                initial="hidden"
                animate="visible"
                className="text-mono text-xs font-medium uppercase tracking-[0.15em] text-accent"
              >
                Blog
              </motion.p>
            </div>
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="md:col-span-7 md:col-start-6"
            >
              <motion.h1
                variants={fadeUpScale}
                initial="hidden"
                animate="visible"
                className="heading-display text-3xl font-semibold leading-[1.05] tracking-tight md:text-5xl"
              >
                Notes & research
                <br />
                <span className="text-accent">logs</span>.
              </motion.h1>
              <motion.p
                variants={fadeInBlur}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.3 }}
                className="mt-4 font-mono text-base leading-relaxed text-text-secondary"
              >
                Writing helps me think. These posts document what I&apos;m learning.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding border-t border-border">
        <div className="container-main mx-auto">
          {posts.length === 0 ? (
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="py-16 text-center"
            >
              <p className="font-mono text-sm text-text-tertiary">No posts yet. Coming soon.</p>
            </motion.div>
          ) : (
            <div className="grid gap-6 md:gap-10 md:grid-cols-12">
              <div className="md:col-span-4" />
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                variants={staggerContainer}
                className="md:col-span-7 md:col-start-6 space-y-4"
              >
                {posts.map((post, i) => (
                  <motion.div key={post.slug} custom={i} variants={cardVariants}>
                    <motion.a
                      href={`/blog/${post.slug}`}
                      whileHover={{ y: -4, scale: 1.01, transition: { duration: 0.3 } }}
                      className="group block rounded-[var(--radius-md)] border border-border bg-surface p-6 transition-all duration-300 hover:border-accent/30 hover:shadow-[0_0_24px_-8px_hsl(var(--accent)/0.12)]"
                    >
                      <div className="mb-3 flex items-center gap-3">
                        <span className="text-mono text-xs text-text-tertiary">{post.date}</span>
                        <span className="text-mono text-xs text-text-tertiary">
                          {post.readTime}
                        </span>
                      </div>
                      <h2 className="text-base font-medium text-text-primary transition-colors group-hover:text-accent">
                        {post.title}
                      </h2>
                      <p className="mt-1.5 font-mono text-sm leading-relaxed text-text-secondary">
                        {post.excerpt}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {post.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-border bg-bg px-2.5 py-0.5 text-mono text-[10px] text-text-tertiary"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </motion.a>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
