'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

const post = {
  slug: 'hello-world',
  title: 'Hello World: Why I Started This Blog',
  content: `This is my first post. I've been thinking about starting a blog for a while, and I've finally decided to just do it.

## Why a Blog?

I read papers, build things, and break things. Most of what I learn stays in my head or in scattered notes. Writing forces me to organize my thoughts and understand things at a deeper level.

## What to Expect

I'll be writing about:

- **AI Security**: Vulnerability detection in LLMs, adversarial attacks, prompt injection
- **Research**: My ongoing projects, failed experiments, and what I'm reading
- **Building**: The technical side of the projects I work on
- **Security Engineering**: Cloud security, vulnerability assessment, and blue team thinking

## The Format

Short, focused posts. No fluff. Every post should have at least one actionable insight or interesting finding.

That's it for now. Let's see where this goes.`,
  date: 'June 2026',
  readTime: '3 min read',
  tags: ['personal', 'meta'],
};

export default function BlogPostPage() {
  return (
    <div className="page-top">
      <section className="section-padding">
        <div className="container-main mx-auto">
          <Link
            href="/blog"
            className="mb-8 inline-flex items-center gap-1 text-sm text-text-tertiary transition-colors hover:text-text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to blog
          </Link>

          <div className="mx-auto max-w-2xl">
            <div className="mb-6 flex items-center gap-3">
              <span className="text-mono text-xs text-text-tertiary">{post.date}</span>
              <span className="text-mono text-xs text-text-tertiary">{post.readTime}</span>
            </div>

            <h1 className="heading-display text-2xl font-semibold leading-tight tracking-tight md:text-4xl">
              {post.title}
            </h1>

            <article className="mt-8 space-y-4 text-base leading-relaxed text-text-secondary">
              {post.content.split('\n').map((line, i) => {
                if (line.startsWith('## ')) {
                  return (
                    <h2 key={i} className="mt-8 mb-3 text-lg font-semibold text-text-primary">
                      {line.replace('## ', '')}
                    </h2>
                  );
                }
                if (line.startsWith('- **')) {
                  const match = line.match(/- \*\*(.+?)\*\*: (.+)/);
                  if (match) {
                    return (
                      <li key={i} className="ml-4 mb-2 list-disc">
                        <strong className="text-text-primary">{match[1]}:</strong>{' '}
                        {match[2]}
                      </li>
                    );
                  }
                }
                if (line.trim() === '') {
                  return <div key={i} className="h-3" />;
                }
                return <p key={i}>{line}</p>;
              })}
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
