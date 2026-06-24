# Ayan Humayoun — Portfolio: Full Product Specification & Vibe-Coding Prompt

> Hand this document directly to Claude Code, Cursor, or any AI coding agent.
> It is a complete product specification. Do not summarize it. Execute it fully.

---

## 0. PROJECT OVERVIEW

Build a **production-quality personal portfolio** for **Ayan Humayoun** — a Computer Science undergraduate at the University of Karachi (UBIT), AI Security Researcher, Co-Founder, and Cloud Security Engineer targeting US PhD programs (Fall 2028) and research/engineering internships.

The portfolio must serve two audiences simultaneously without compromising either:

1. **Primary: US PhD Admissions Committees & Research Professors** — They need to see intellectual seriousness, research trajectory, and potential for funded research in AI Security, Adversarial ML, and Cloud Security.
2. **Secondary: Startup Founders & Technical Recruiters** — They need to see proven hands-on work, technical depth, and a builder's mindset.

When someone opens this site, they must immediately think:
> *"This person is serious. This person is building toward something important."*

---

## 1. PERSONAL BRAND PHILOSOPHY

**Positioning Statement:**
Ayan Humayoun is an AI Security Engineer and independent researcher at the intersection of artificial intelligence and cybersecurity — studying how LLMs can be exploited, how AI systems can be hardened, and how security principles must evolve in the age of intelligent systems.

**Brand Pillars:**
- **Researcher First** — Every section signals intellectual curiosity and long-term thinking
- **Builder** — Real projects, real code, real infrastructure
- **Transparent Trajectory** — Honest about being early-career; the arc matters more than the resume
- **Precision** — Sharp, clean, no fluff. Every word earns its place.

**Tone:** Serious (4/5), Minimal (4/5), Academic-leaning (4/5) with a subtle hacker undercurrent. Not cold — warm precision.

---

## 2. VISUAL IDENTITY SYSTEM

### 2.1 Design Direction
**Primary aesthetic:** Luxury Minimalism × Developer Dark × Typography-Forward

This is NOT a typical "dark hacker portfolio." It is closer to how a well-funded AI research lab would present itself — disciplined, confident, sparse. Think: a research paper that became a website. Every element must justify its existence.

**Anti-patterns to strictly avoid:**
- Purple gradients or fake AI neon glows
- Generic particle backgrounds that exist for novelty
- Gradient text that looks AI-generated
- Cluttered layouts
- Anything that looks like a Tailwind template
- Heavy drop shadows
- Glassmorphism as a trend (use only with restraint if it serves a purpose)

---

### 2.2 Color System (Design Tokens)

```css
:root {
  /* Backgrounds */
  --color-bg-dark:         #0A0A0A;   /* Near-black, not pure black */
  --color-bg-surface:      #111111;   /* Card/section background */
  --color-bg-elevated:     #1A1A1A;   /* Hover states, elevated cards */
  --color-bg-light:        #F8F7F4;   /* Light mode background - warm off-white */
  --color-bg-light-surface:#EFEFEC;   /* Light mode surface */

  /* Primary Text */
  --color-text-primary:    #F0EEE9;   /* Warm near-white for dark mode */
  --color-text-secondary:  #888885;   /* Muted, secondary information */
  --color-text-tertiary:   #555552;   /* Labels, metadata */
  --color-text-dark:       #111111;   /* Dark mode text for light theme */

  /* Accent — Single, deliberate accent color */
  --color-accent:          #C8A96E;   /* Warm gold — academic prestige signal */
  --color-accent-subtle:   #C8A96E18; /* Accent at low opacity for backgrounds */
  --color-accent-hover:    #D4BA85;   /* Slightly brighter on hover */

  /* Semantic */
  --color-border:          #222220;   /* Subtle borders dark mode */
  --color-border-light:    #E2E0DC;   /* Subtle borders light mode */
  --color-success:         #4A9E6B;
  --color-warning:         #C8A96E;
  --color-research:        #6E9EC8;   /* Blue for research tags */

  /* Gradients — used sparingly, not decoratively */
  --gradient-subtle: linear-gradient(180deg, #111111 0%, #0A0A0A 100%);
  --gradient-hero:   linear-gradient(135deg, #0A0A0A 0%, #111111 60%, #151510 100%);
}
```

**Light/Dark Mode:** Both required. Default to dark. User toggle persists to localStorage. System preference respected on first load.

---

### 2.3 Typography System

**Display Font:** `Instrument Serif` (Google Fonts) — Used ONLY for hero headlines and section titles. Gives the academic authority of a serif with modern proportions. Italics used for emphasis on key phrases.

**Heading Font:** `Geist` (Vercel's open source font, available via npm `geist`) — Clean, technical, modern. Used for subheadings, navigation, card titles.

**Body Font:** `Inter` (Google Fonts) — Primary reading font for paragraphs, descriptions.

**Mono Font:** `Geist Mono` — Used for code snippets, terminal elements, file paths, tech stack labels.

**Type Scale:**
```css
--text-xs:   0.75rem;   /* 12px — metadata, labels */
--text-sm:   0.875rem;  /* 14px — secondary body */
--text-base: 1rem;      /* 16px — primary body */
--text-lg:   1.125rem;  /* 18px — lead text */
--text-xl:   1.25rem;   /* 20px — card titles */
--text-2xl:  1.5rem;    /* 24px — section subheads */
--text-3xl:  1.875rem;  /* 30px — section heads */
--text-4xl:  2.25rem;   /* 36px */
--text-5xl:  3rem;      /* 48px — hero subhead */
--text-6xl:  3.75rem;   /* 60px */
--text-7xl:  4.5rem;    /* 72px — hero headline */

--leading-tight:  1.1;
--leading-snug:   1.25;
--leading-normal: 1.5;
--leading-relaxed:1.625;

--tracking-tight:  -0.04em;  /* Headlines */
--tracking-normal:  0em;
--tracking-wide:    0.08em;  /* Labels, eyebrows */
--tracking-widest:  0.15em;  /* Section markers */
```

**Typography Rules:**
- Hero headline: `Instrument Serif`, 72px, tracking-tight, weight 400
- Key italic phrases in hero: `Instrument Serif italic`
- Navigation: `Geist`, 14px, tracking-wide, uppercase
- Section eyebrows (e.g., "01 — RESEARCH"): `Geist Mono`, 11px, tracking-widest, color: accent
- Body text: `Inter`, 16px, leading-relaxed
- Code: `Geist Mono`, 13px

---

### 2.4 Spacing System

```css
--space-1:  0.25rem;   /* 4px */
--space-2:  0.5rem;    /* 8px */
--space-3:  0.75rem;   /* 12px */
--space-4:  1rem;      /* 16px */
--space-5:  1.25rem;   /* 20px */
--space-6:  1.5rem;    /* 24px */
--space-8:  2rem;      /* 32px */
--space-10: 2.5rem;    /* 40px */
--space-12: 3rem;      /* 48px */
--space-16: 4rem;      /* 64px */
--space-20: 5rem;      /* 80px */
--space-24: 6rem;      /* 96px */
--space-32: 8rem;      /* 128px */
--space-40: 10rem;     /* 160px */

/* Section vertical padding: 96px desktop, 64px tablet, 48px mobile */
/* Max content width: 1200px */
/* Reading column max-width: 680px */
/* Card grid gap: 24px */
```

---

### 2.5 Border Radius & Shadows

```css
--radius-sm:   4px;
--radius-md:   8px;
--radius-lg:   12px;
--radius-xl:   16px;
--radius-full: 9999px;

/* Shadows — use sparingly */
--shadow-card: 0 1px 3px rgba(0,0,0,0.4), 0 1px 2px rgba(0,0,0,0.3);
--shadow-elevated: 0 4px 16px rgba(0,0,0,0.5);
--shadow-accent: 0 0 24px rgba(200, 169, 110, 0.08);
```

---

## 3. TECHNOLOGY STACK

```
Framework:      Next.js 14+ (App Router)
Language:       TypeScript (strict mode)
Styling:        Tailwind CSS v3 + CSS custom properties for design tokens
Animations:     Motion (motion.dev) — primary animation library
                Framer Motion — for complex layout animations if needed
                GSAP (free tier) — for scroll-driven text animations
3D/Canvas:      Three.js — subtle background canvas on hero only
Icons:          Lucide React
Fonts:          next/font (Google + local)
GitHub Data:    GitHub REST API (public, no auth needed for public repos)
Markdown:       MDX + next-mdx-remote (for future blog posts)
Theme:          next-themes (dark/light toggle)
SEO:            Next.js built-in metadata API
Analytics:      Vercel Analytics (free tier, privacy-respecting)
Deployment:     Vercel (free tier, automatic from GitHub)
CI/CD:          GitHub Actions (lint + build check on push)
```

**Do NOT use:**
- Any CSS framework other than Tailwind
- jQuery
- Bootstrap
- Any paid UI component library
- Sanity or any CMS for MVP (MDX files are sufficient)
- Redux (use React state + context only)

---

## 4. PROJECT STRUCTURE

```
ayan-portfolio/
├── app/
│   ├── layout.tsx              # Root layout, font loading, theme provider
│   ├── page.tsx                # Home page (landing)
│   ├── about/
│   │   └── page.tsx
│   ├── research/
│   │   └── page.tsx
│   ├── projects/
│   │   └── page.tsx
│   ├── experience/
│   │   └── page.tsx
│   ├── blog/
│   │   ├── page.tsx            # Blog index
│   │   └── [slug]/
│   │       └── page.tsx        # Individual post
│   ├── now/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   └── resume/
│       └── page.tsx            # Inline resume viewer
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── ThemeToggle.tsx
│   ├── home/
│   │   ├── HeroSection.tsx
│   │   ├── AboutTeaser.tsx
│   │   ├── ResearchTeaser.tsx
│   │   ├── ProjectsTeaser.tsx
│   │   ├── ExperienceTeaser.tsx
│   │   └── CTASection.tsx
│   ├── research/
│   │   ├── ResearchCard.tsx
│   │   ├── KnowledgeGraph.tsx
│   │   └── ResearchTimeline.tsx
│   ├── projects/
│   │   └── ProjectCard.tsx
│   ├── shared/
│   │   ├── SectionHeader.tsx
│   │   ├── Tag.tsx
│   │   ├── AnimatedText.tsx
│   │   ├── GitHubActivity.tsx
│   │   └── CurrentlyReading.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Card.tsx
│       └── Separator.tsx
├── content/
│   ├── research/
│   │   └── llm-vuln-detection.mdx
│   ├── projects/
│   │   └── *.mdx
│   └── blog/
│       └── *.mdx               # Empty for now, scaffold only
├── lib/
│   ├── github.ts               # GitHub API fetching
│   ├── fonts.ts                # Font definitions
│   └── utils.ts
├── public/
│   ├── resume.pdf              # Ayan's CV
│   └── og-image.png            # Open Graph image
├── styles/
│   └── globals.css             # CSS custom properties, base styles
├── types/
│   └── index.ts
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── .env.local                  # NEXT_PUBLIC_GITHUB_USERNAME=ayan-humayoun56
```

---

## 5. PAGE SPECIFICATIONS

---

### 5.1 HOME PAGE (`/`)

The home page is a **scrolling narrative**. Each section tells the next chapter of Ayan's story. No jarring jumps. One long, continuous scroll that builds a picture of who this person is and where they're going.

#### Hero Section

**Layout:** Full viewport height (100vh). Centered vertically. Text-heavy. No background image. Subtle animated canvas behind the text.

**Background:** Three.js canvas with extremely subtle, slow-drifting particles. Particles should look like data points or nodes in a network graph — not stars. Color: `rgba(200, 169, 110, 0.12)`. They move very slowly (imperceptibly almost). Reduced motion: disable entirely.

**Content Structure:**
```
[Eyebrow — Geist Mono, gold accent]
AI Security Researcher · University of Karachi · UBIT

[Main Headline — Instrument Serif, 72px desktop / 48px mobile]
Securing the systems
that will shape
*everything.*

[Subheading — Inter, 18px, secondary text color]
CS undergraduate studying the intersection of AI and cybersecurity —
researching LLM vulnerabilities, adversarial ML attacks, and
cloud security at the edge of what's understood.

[Two CTAs side by side]
[Primary Button] View Research →
[Ghost Button]   See Projects
```

**Italic word "everything" in the headline uses Instrument Serif italic — this is the signature typographic moment of the entire site.**

**Scroll indicator:** Small animated chevron or "scroll" text fades in after 1.5s, fades out on first scroll.

**On scroll:** Hero content fades out gracefully (opacity + slight upward translate) as the next section enters.

---

#### About Teaser Section

**Visual:** Left: large section number "01" in very light weight Instrument Serif (decorative, barely visible). Right: Content.

**Content:**
```
[Eyebrow] ABOUT
[Headline] Building at the edge of AI and security.
[Body — 2–3 sentences]
I'm Ayan Humayoun, a third-year CS student at UBIT, University of Karachi.
I co-founded two AI ventures, worked as a security engineer, and am
independently researching how LLMs handle vulnerability detection.
My goal: a funded PhD at a US institution, contributing empirical research
to AI security.

[Link] More about me →
```

---

#### Research Teaser Section

**Visual:** Dark card with a subtle accent border on left edge. Shows the active research project.

**Content:**
```
[Eyebrow] RESEARCH IN PROGRESS
[Headline] LLM Vulnerability Detection via Prompting Strategies
[Status Badge] Active · Started 2025
[Body]
Investigating whether open-source LLMs can reliably detect vulnerabilities
in codebases using structured prompting strategies. Currently conducting
literature review and identifying research gaps.

[GitHub Link] github.com/ayan-humayoun56/LLM-vuln-research →
[Link] Full research page →
```

---

#### Projects Teaser Section

**Layout:** 2-column card grid. Shows 3 most relevant projects. Each card:
- Project name
- One-line description
- Tech tags
- Link to GitHub or detail

---

#### Experience Teaser Section

**Layout:** Minimal timeline. 3 most recent roles. Each entry:
- Role + Company
- Date range
- One key sentence

---

#### CTA Section (bottom of home)

```
[Headline — Instrument Serif]
Looking for a research collaborator?
A security engineering intern?

[Body]
Whether you're a professor building a research agenda or a startup
that needs a security-minded engineer — let's talk.

[Button] Get in touch →
[Secondary link] Download CV (PDF)
```

---

### 5.2 ABOUT PAGE (`/about`)

**Tell the story. Don't list facts.**

**Sections:**

**1. Introduction block**
Full-width. Photo placeholder (or initials avatar if no photo). Large text:
```
I'm Ayan Humayoun.
I study how AI systems break —
and how to make them harder to break.
```

**2. The Story (narrative prose)**
Written in first person. 3–4 paragraphs covering:
- Background in Karachi, CS at UBIT
- How he got interested in AI security (seeing model failures at Rhombix)
- Co-founding VektaLabs and Novatos AI
- Current independent research
- Goal: PhD in the US, contributing to AI security research

**3. Research Interests (visual tags)**
Grid of interest areas with subtle icons:
- AI Security & LLM Vulnerabilities
- Adversarial Machine Learning
- Cloud Security Architecture
- Secure Intelligent Systems
- AI Safety
- Applied Security Research

**4. Education block**
```
BSc Computer Science
University of Karachi — UBIT
Jan 2024 – Dec 2027 (Expected)

Relevant Coursework:
Operating Systems · Computer Networks · Cloud Computing ·
Machine Learning Fundamentals · Cybersecurity Foundations ·
Secure Systems · Applied AI Systems
```

**5. Certifications grid**
Clean card grid. Each cert:
- Issuer
- Cert name
- Year
Certs to include:
- AWS Cloud Practitioner (CLF-C02)
- TryHackMe AI Security Path (In Progress)
- Microsoft SOC Foundations Program
- Cisco Introduction to Cybersecurity
- Cisco Networking Basics
- OPSWAT ICIP
- Deloitte Cyber Security Job Simulation
- DataCamp Networking Basics
- TryHackMe Pre Security

**6. Tools & Skills**
NOT a progress bar (avoid those — they're meaningless). Instead use a clean tag cloud grouped by category:

```
Languages:     Python · C++
Security:      Vulnerability Assessment · Burp Suite · Nmap · Wireshark · Kali Linux
Cloud:         AWS · Azure · Docker · Linux
AI/ML:         Scikit-learn · NumPy · Pandas · HuggingFace (learning) · PyTorch (learning)
Networking:    VLANs · Static Routing · Cisco Packet Tracer
Research:      Literature Review · Adversarial ML · LLM Security
```

**7. Beyond the work**
2–3 sentences. Human, honest. Something like:
"I'm based in Karachi, Pakistan. I think deeply about where AI is taking security — and where security needs to be taken to meet AI. When I'm not reading papers or building, I'm writing notes on what I'm learning."

---

### 5.3 RESEARCH PAGE (`/research`)

**This is the most important page for the PhD audience.**

**Design principle:** This should feel like a research lab page, not a portfolio page. Sparse. Authoritative. Every word matters.

**Sections:**

**1. Research Statement**
```
[Eyebrow] RESEARCH FOCUS
[Headline — Instrument Serif]
How do we secure systems that are designed to think?

[Body]
My research sits at the intersection of AI capabilities and security
vulnerabilities — examining how language models can be manipulated,
exploited, or fail silently in ways that matter to the real world.
I'm particularly interested in empirical evaluation: not just theoretical
threat models, but experiments that produce measurable results.
```

**2. Active Research**
Large featured card:
```
[Status: ACTIVE] [Started: 2025]

LLM-Based Vulnerability Detection:
A Comparative Study of Prompting Strategies

Investigating whether open-source large language models can reliably
detect security vulnerabilities in codebases — and whether structured
prompting strategies (zero-shot, few-shot, chain-of-thought, role prompting)
meaningfully affect detection accuracy and false positive rates.

Status: Literature Review & Research Gap Analysis
Repository: github.com/ayan-humayoun56/LLM-vuln-research
Supervisor: Independent (Seeking faculty collaboration)

[Research Interests Tags]
LLM Security · Code Analysis · Prompt Engineering · Adversarial Evaluation
```

**3. Research Interests Grid**
6 cards, each with:
- Topic name
- 2-sentence description of why it matters and Ayan's angle
Topics:
1. LLM Vulnerability Detection
2. Adversarial Machine Learning
3. AI Red Teaming
4. Cloud Security Architecture
5. Secure Intelligent Systems
6. AI Safety & Alignment (Security Perspective)

**4. Research Timeline (visual)**
Vertical timeline component:
```
2025 — Independent research begins
       Literature review: ML-based malware detection
       
2025 — LLM vulnerability detection project initiated
       Research repository created on GitHub
       
2026 — [Planned] Faculty collaboration at UBIT
       [Planned] Formal thesis topic selection
       
2027 — [Planned] Thesis submission
       [Planned] Conference paper submission
       
2028 — PhD application (Fall 2028)
```
Future items styled differently (dashed border, lower opacity).

**5. Papers Currently Reading**
A manually curated list (hardcoded for MVP, editable in content file):
3–5 papers with:
- Title
- Authors
- Conference/Journal
- Why Ayan is reading it (one sentence)

**6. Skills Relevant to Research**
```
Empirical Methods · Literature Review · Research Gap Analysis ·
Python for ML Experimentation · Security Assessment · Adversarial Evaluation
```

---

### 5.4 PROJECTS PAGE (`/projects`)

**All projects shown. No filter needed for MVP.**

**Project Cards — full list:**

**1. LLM Vulnerability Detection Research (Research Project)**
- Status: Active
- Stack: Python, HuggingFace, LLM APIs
- Link: github.com/ayan-humayoun56/LLM-vuln-research

**2. Malware Detection Using Machine Learning**
- Status: In Progress
- Stack: Python, Scikit-learn
- Description: Building classifier for malware detection using static analysis features

**3. AWS Cloud Learning & Hands-On Labs Portfolio**
- Status: Completed
- Stack: AWS (EC2, S3, IAM, VPC, CloudWatch)
- Link: GitHub

**4. Enterprise Network with Inter-VLAN Routing**
- Status: Completed
- Stack: Cisco Packet Tracer, VLAN, Router-on-a-stick
- Description: Designed 3-department office network (HR, IT, Finance) with inter-VLAN routing

**5. Scalable Office Network Using VLANs**
- Status: Completed
- Stack: Cisco Packet Tracer

**6. Secure Multi-Router Static Routing**
- Status: Completed
- Stack: Cisco Packet Tracer

**7. Social Network Analysis Using Graph Data Structures**
- Status: Completed
- Stack: Python (university project)
- Link: GitHub

**8. CompTIA Security+ Notes Repository**
- Status: Ongoing
- Stack: Markdown, GitHub
- Link: github.com/ayan-humayoun56/Comptia-Security-Professor-Messor
- Note: "Structured study notes from Professor Messer's CompTIA Security+ course"

**Card anatomy:**
```
[Status badge: Active / In Progress / Completed]
[Project Name — Geist, 18px]
[Category tag: Research / Infrastructure / ML / Security]
[Description — Inter, 14px, 2–3 lines]
[Tech stack tags]
[Links: GitHub → / Live →]
```

---

### 5.5 EXPERIENCE PAGE (`/experience`)

**Two-column layout on desktop. Single column on mobile.**

**Left column:** Vertical timeline visual
**Right column:** Detailed content for selected/scrolled item

**Timeline entries (reverse chronological):**

```
Apr 2026 – Present
VektaLabs · Co-Founder
Karachi, Pakistan
Tags: Cloud Infrastructure · Security Architecture · Startup

Feb 2026 – Mar 2026
AEROX ERP · Security Engineer
Karachi, Pakistan
Tags: Code Review · Vulnerability Assessment · Enterprise Security

Jun 2025 – Oct 2025
Novatos AI · Co-Founder
Karachi, Pakistan
Tags: AI SaaS · Cloud-Native · Backend Architecture

Apr 2025 – Jun 2025
Jobnest · AI Software Engineer
Remote, USA
Tags: Full-Stack · AI Integration · SaaS

Dec 2024 – May 2025
Rhombix Technologies · Data Science Intern
Remote, Pakistan
Tags: ML · Data Pipelines · AI Systems

Jan 2024 – Present
University of Karachi — UBIT · BSc CS Student
Karachi, Pakistan
```

Each entry expands or is always visible with:
- Full description from CV (rewritten for portfolio tone)
- Key outcomes/learnings
- Relevant skills applied

---

### 5.6 NOW PAGE (`/now`)

**Simple, human, regularly updated.**

```
[Eyebrow] WHAT I'M DOING NOW
[Updated: June 2026]

CURRENTLY WORKING ON
· LLM vulnerability detection research (literature review phase)
· TryHackMe AI Security learning path
· CompTIA Security+ self-study

CURRENTLY LEARNING
· PyTorch fundamentals
· Adversarial ML attack techniques
· Research methodology and academic writing

CURRENTLY READING
· [3–5 papers listed with links]

GOALS FOR 2026
· Complete LLM research paper draft
· Begin CTF participation
· Establish research collaboration with a faculty member
· Apply for research internships
```

*This page is intentionally simple. It humanizes Ayan and shows active momentum.*

---

### 5.7 BLOG PAGE (`/blog`)

**Scaffold only for MVP. No content yet.**

Show a clean empty state:
```
[Headline] Writing

[Body]
I'm working on writing in public. Notes on AI security,
research methodology, and what I'm learning.
First post coming soon.

[Subscribe placeholder — email input]
"Get notified when I publish."
```

*When posts exist, render as a clean list: title, date, reading time, tags.*

---

### 5.8 CONTACT PAGE (`/contact`)

**Not a generic contact form. Make it purposeful.**

```
[Headline — Instrument Serif]
Let's talk about research,
security, or building things.

[Subtext]
I'm particularly interested in hearing from:
research professors in AI security or ML security,
startup founders working at the intersection of AI and security,
and anyone doing interesting work in cloud security or adversarial ML.

[Contact Options — clean card grid]
Email          ayanhumayoun1@gmail.com
LinkedIn       linkedin.com/in/ayan-humayun-02940b3a3
GitHub         github.com/ayan-humayoun56

[Simple contact form]
Name
Email
Subject (dropdown: Research Collaboration / Internship / General)
Message
Send →
```

*Form submits to a Formspree endpoint (free tier). No backend needed.*

---

### 5.9 RESUME PAGE (`/resume`)

**Inline CV viewer + download option.**

```
[Download CV PDF button — prominent]
[Embedded PDF viewer — use react-pdf or iframe]
```

*The actual PDF is at /public/resume.pdf*

---

## 6. NAVIGATION

**Navbar — fixed top, full width, blur backdrop:**

```
[Left] AH  (monogram, links to home)

[Right — desktop] Research  Projects  Experience  Now  Writing  Contact

[Far right] [Theme Toggle] [Download CV]
```

**Mobile:** Hamburger menu → full-screen overlay with large navigation links. Animated open/close with Motion.

**Active state:** Current page link has gold accent underline.

**Scroll behavior:** Navbar background transitions from transparent to `rgba(10,10,10,0.85)` with blur after 40px scroll.

---

## 7. FOOTER

**Minimal. Three columns:**

```
[Left]
Ayan Humayoun
AI Security Researcher
University of Karachi — UBIT

[Center]
Navigation links (compact)

[Right]
github.com/ayan-humayoun56
linkedin.com/in/ayan-humayun-02940b3a3
ayanhumayoun1@gmail.com

[Bottom bar]
© 2026 Ayan Humayoun · Built with Next.js · Deployed on Vercel
```

---

## 8. ANIMATION & INTERACTION SYSTEM

**Philosophy:** Animation serves meaning. Every motion tells you something. Nothing moves just to look impressive.

### 8.1 Global Transitions

**Page transitions:** Fade in on load (opacity 0 → 1, 300ms ease-out). No sliding pages.

**Scroll reveals:** Elements fade up (translateY: 20px → 0, opacity 0 → 1) as they enter viewport. Use Motion's `whileInView`. Stagger children by 80ms. Threshold: 0.1.

**Reduced motion:** All animations disabled when `prefers-reduced-motion: reduce`. Use Motion's `useReducedMotion()` hook.

### 8.2 Hero Animations

**Text entrance sequence:**
1. Eyebrow fades in (0ms delay)
2. Headline animates character by character (split into words, each word fades+slides up, 30ms stagger per word, starts at 200ms)
3. Subheading fades in (after headline completes)
4. CTAs fade in (after subheading)

**Headline word animation implementation:**
```tsx
// Split headline into words, animate each with Motion
const words = headline.split(' ')
// Each word: initial={{ opacity: 0, y: 20 }}, animate={{ opacity: 1, y: 0 }}
// transition: { delay: index * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }
```

### 8.3 Micro-interactions

**Buttons:**
- Hover: subtle background fill from left (clip-path or width transition), 200ms
- Active: scale(0.97), 100ms

**Cards:**
- Hover: translateY(-2px), border-color shifts to accent, 200ms ease
- Subtle box-shadow increase on hover

**Links:**
- Underline animates from left to right on hover (using pseudo-element width transition)

**Theme toggle:**
- Icon rotates 180° on switch, 300ms

**Navigation links:**
- Hover: gold accent underline slides in from left, 200ms

### 8.4 Cursor Effect

**Custom cursor (desktop only):**
- Small dot (6px) that follows mouse position with slight lag (lerp)
- When hovering links/buttons: cursor expands to 32px ring, changes blend mode
- Implementation: use `motion.div` with `useMotionValue` + `useSpring` for position
- Disable on mobile/touch

### 8.5 Scroll Storytelling

**Research Timeline:**
- As user scrolls, timeline fills from top to bottom (vertical line animates height based on scroll position)
- Each timeline node pulses subtly when it enters view

**Section transitions:**
- As one section exits viewport, next section's content begins fading in
- Creates a flowing narrative feel, not jarring jumps

### 8.6 GitHub Activity Feed

Fetch from GitHub REST API:
```
GET https://api.github.com/users/ayan-humayoun56/events/public
```

Display as a live feed widget on the home page or about page:
- Last 5–8 events
- Each event shows: type (push, star, fork), repo name, time ago
- Animate each item in as a list with stagger

### 8.7 Knowledge Graph (Research Page)

Build with SVG + Motion:
- Nodes: Research topics (AI Security, Adversarial ML, LLM Security, Cloud Security, AI Safety)
- Central node: "Ayan Humayoun"
- Edges: connecting lines with subtle pulse animation
- On hover: node highlights, related nodes glow subtly
- Keep it lightweight — SVG-based, not Three.js (performance)

**Node positions:** Calculate to avoid overlap. Arrange in a web/spider pattern.

### 8.8 Canvas Background (Hero Only)

Three.js implementation:
```tsx
// Small floating particles
// Count: 60-80 particles
// Speed: very slow drift (0.0002 multiplier)
// Color: rgba(200, 169, 110, 0.15)
// Size: 1.5px to 3px
// No connection lines (too generic)
// Responds to mouse position subtly (particles drift toward cursor)
// Remove on mobile
```

---

## 9. COMPONENT SPECIFICATIONS

### SectionHeader
```tsx
interface SectionHeaderProps {
  eyebrow: string        // e.g., "01 — RESEARCH"
  headline: string
  subtext?: string
  align?: 'left' | 'center'
}
// Eyebrow: Geist Mono, 11px, tracking-widest, gold accent color
// Headline: Instrument Serif, 36–48px
// 16px gap between eyebrow and headline
```

### Tag
```tsx
interface TagProps {
  label: string
  variant?: 'default' | 'research' | 'active' | 'mono'
}
// default: bg surface, text secondary, border border-color
// research: bg research-color/10, text research-color
// active: bg accent/15, text accent
// mono: Geist Mono font
```

### Card
```tsx
interface CardProps {
  children: React.ReactNode
  hoverable?: boolean    // adds hover animation
  accent?: boolean       // left accent border
}
// Base: bg surface, border border-color, radius-lg, p-6
// hoverable: adds translateY on hover
// accent: 2px left border in accent color
```

### Button
```tsx
interface ButtonProps {
  variant: 'primary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  href?: string          // renders as <a> if provided
  icon?: React.ReactNode
}
```

### AnimatedText
```tsx
// Splits text into words/chars and animates with stagger
// Used only for hero headline
interface AnimatedTextProps {
  text: string
  splitBy: 'word' | 'char'
  delay?: number
}
```

---

## 10. RESPONSIVE BEHAVIOR

### Breakpoints (Tailwind defaults + custom)
```
sm:  640px
md:  768px
lg:  1024px
xl:  1280px
2xl: 1536px
```

### Key Responsive Rules:
- Hero headline: 72px → 48px (md) → 36px (sm)
- Navigation: full → hamburger (md and below)
- Project grid: 3 cols → 2 cols (md) → 1 col (sm)
- Experience timeline: 2 col → 1 col (md)
- Canvas background: hidden on mobile
- Cursor effects: disabled on touch devices
- Padding: 96px sections → 64px (md) → 48px (sm)
- Font sizes scale down by ~15% on mobile

---

## 11. SEO & METADATA

**Root layout metadata:**
```tsx
export const metadata: Metadata = {
  title: {
    default: 'Ayan Humayoun — AI Security Researcher',
    template: '%s | Ayan Humayoun'
  },
  description: 'CS undergraduate and independent AI security researcher studying LLM vulnerabilities, adversarial ML, and cloud security. Based in Karachi, Pakistan.',
  keywords: ['AI Security', 'LLM Security', 'Adversarial ML', 'Cloud Security', 'Security Researcher', 'CS Student'],
  authors: [{ name: 'Ayan Humayoun' }],
  creator: 'Ayan Humayoun',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://ayanhumayoun.vercel.app',
    title: 'Ayan Humayoun — AI Security Researcher',
    description: '...',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ayan Humayoun — AI Security Researcher',
    description: '...',
    images: ['/og-image.png']
  },
  robots: { index: true, follow: true },
}
```

Each page gets its own metadata export.

---

## 12. PERFORMANCE REQUIREMENTS

- **Lighthouse score targets:** Performance ≥90, Accessibility ≥95, SEO ≥95, Best Practices ≥95
- **Core Web Vitals:** LCP <2.5s, CLS <0.1, FID <100ms
- **Font loading:** `next/font` with `display: swap`, preload critical fonts
- **Images:** Use `next/image` for all images. WebP format. Proper width/height to prevent CLS.
- **Three.js:** Dynamic import with `ssr: false`. Lazy loaded. 
- **Animation libraries:** Only import what's used (tree-shake Motion)
- **Bundle:** Target <200KB initial JS bundle (gzipped)
- **No layout shift:** Reserve space for dynamic content (GitHub feed, etc.)

---

## 13. ACCESSIBILITY

- All interactive elements keyboard navigable (Tab, Enter, Space)
- Focus indicators visible and styled (gold outline, 2px)
- Color contrast ratio ≥ 4.5:1 for all text
- ARIA labels on icon-only buttons
- `alt` text on all images
- `prefers-reduced-motion` respected everywhere
- `prefers-color-scheme` respected on first load
- Semantic HTML: proper heading hierarchy (h1 → h6), nav, main, section, article
- Skip to main content link (visually hidden, visible on focus)

---

## 14. CONTENT DATA STRUCTURE

Create a `/content/data/` directory with JSON or TypeScript files for all dynamic content:

```ts
// content/data/projects.ts
export const projects = [
  {
    id: 'llm-vuln-research',
    title: 'LLM Vulnerability Detection Research',
    category: 'Research',
    status: 'active',
    description: '...',
    stack: ['Python', 'HuggingFace', 'LLM APIs'],
    links: { github: 'https://github.com/ayan-humayoun56/LLM-vuln-research' },
    featured: true,
  },
  // ...
]

// content/data/experience.ts
export const experience = [
  {
    role: 'Co-Founder',
    company: 'VektaLabs',
    type: 'Startup',
    location: 'Karachi, Pakistan',
    start: '2026-04',
    end: null, // null = present
    description: '...',
    tags: ['Cloud Infrastructure', 'Security Architecture'],
  },
  // ...
]

// content/data/research.ts
// content/data/certifications.ts
// content/data/now.ts  (manually updated)
// content/data/reading.ts  (papers currently reading)
```

---

## 15. GITHUB ACTIVITY INTEGRATION

```ts
// lib/github.ts
export async function getGitHubActivity() {
  const res = await fetch(
    'https://api.github.com/users/ayan-humayoun56/events/public',
    { next: { revalidate: 3600 } } // Revalidate every hour
  )
  const data = await res.json()
  return data.slice(0, 8)
}
```

Display as a feed widget. Map event types to human-readable strings:
- `PushEvent` → "Pushed to {repo}"
- `CreateEvent` → "Created {repo}"
- `WatchEvent` → "Starred {repo}"
- `ForkEvent` → "Forked {repo}"

---

## 16. THEME IMPLEMENTATION

```tsx
// Use next-themes
// Wrap root layout in ThemeProvider
// defaultTheme="dark"
// enableSystem={true}
// attribute="class"

// In globals.css:
// .dark { /* dark mode CSS vars */ }
// .light { /* light mode CSS vars */ }
```

Theme toggle button: moon/sun icon, top-right of navbar. Smooth icon transition.

---

## 17. DEPLOYMENT

1. Initialize git repo, push to GitHub
2. Connect to Vercel (free tier, automatic deploys)
3. Set environment variables in Vercel dashboard (none required for MVP)
4. Custom domain: connect when purchased (namecheap.com recommended)
5. Enable Vercel Analytics in dashboard

**GitHub Actions CI (`.github/workflows/ci.yml`):**
```yaml
name: CI
on: [push, pull_request]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '20' }
      - run: npm ci
      - run: npm run build
      - run: npm run lint
```

---

## 18. CODING CONVENTIONS

- **TypeScript:** Strict mode. No `any`. Proper interfaces for all props.
- **Components:** Functional components only. No class components.
- **State:** `useState`, `useReducer` for local state. No global state manager needed.
- **Naming:** PascalCase components, camelCase variables, kebab-case files
- **Imports:** Absolute imports (`@/components/...`) via tsconfig paths
- **CSS:** Tailwind utility classes + CSS custom properties for design tokens. No inline styles.
- **Motion:** All animations use Motion (`motion/react`). Import only used components.
- **Comments:** Comment non-obvious logic. Components self-document via TypeScript interfaces.
- **Error handling:** Wrap GitHub API calls in try/catch with fallback UI

---

## 19. QUALITY CHECKLIST (Pre-Launch)

- [ ] All pages render on mobile, tablet, desktop
- [ ] Dark mode and light mode look polished
- [ ] All links work (no 404s)
- [ ] GitHub activity feed loads (fallback if API fails)
- [ ] PDF resume downloads correctly
- [ ] Contact form submits to Formspree
- [ ] Lighthouse scores: Performance ≥90, Accessibility ≥95
- [ ] No console errors in production build
- [ ] OG image renders correctly (test with og-image.vercel.app)
- [ ] Fonts load without FOUT (Flash of Unstyled Text)
- [ ] Animations respect `prefers-reduced-motion`
- [ ] Custom cursor disabled on touch devices
- [ ] All images have alt text
- [ ] Keyboard navigation works throughout
- [ ] Three.js canvas loads after hydration (no SSR errors)

---

## 20. MVP vs FUTURE FEATURES

### MVP (Build Now)
- [x] All 9 pages
- [x] Full animation system
- [x] Dark/light mode
- [x] GitHub activity feed
- [x] Knowledge graph (SVG)
- [x] Research timeline
- [x] Custom cursor
- [x] Contact form (Formspree)
- [x] Resume PDF inline viewer + download
- [x] SEO metadata

### Future (After MVP)
- [ ] AI assistant trained on Ayan's work and research notes
- [ ] Blog with MDX posts
- [ ] CTF writeups section (when Ayan starts CTFs)
- [ ] Research progress tracker with milestone system
- [ ] Email newsletter capture (ConvertKit or Resend)
- [ ] Speaking section (when conference appearances begin)
- [ ] Academic publications section (when papers are published)
- [ ] Command palette (Cmd+K) for keyboard-first navigation

---

## 21. ACCEPTANCE CRITERIA

The portfolio is complete when:

1. A research professor opening the site immediately understands that Ayan is a serious, emerging AI security researcher with a clear trajectory — not just a student with a resume website.

2. A startup founder or technical recruiter can quickly navigate to projects and experience, understand Ayan's technical depth, and find a clear way to contact him.

3. The visual design is sharp, minimal, and premium — nothing looks auto-generated, template-based, or amateur.

4. All pages load in under 2 seconds on a standard connection.

5. The site works perfectly on iPhone Safari, Android Chrome, and all major desktop browsers.

6. The site is deployed live on Vercel and accessible via URL.

---

*End of specification. Build it exactly as described. When in doubt, choose precision over decoration and function over novelty.*
