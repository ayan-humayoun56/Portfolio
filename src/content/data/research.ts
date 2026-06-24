import type { ResearchInterest, ResearchPaper } from '@/types';

export const activeResearch = {
  title: 'LLM-Based Vulnerability Detection: A Comparative Study of Prompting Strategies',
  status: 'Active',
  startYear: '2025',
  description:
    'Investigating whether open-source large language models can reliably detect security vulnerabilities in codebases — and whether structured prompting strategies (zero-shot, few-shot, chain-of-thought, role prompting) meaningfully affect detection accuracy and false positive rates.',
  currentPhase: 'Literature Review & Research Gap Analysis',
  repository: 'https://github.com/ayan-humayoun56/LLM-vuln-research',
  supervisor: 'Independent (Seeking faculty collaboration)',
  tags: ['LLM Security', 'Code Analysis', 'Prompt Engineering', 'Adversarial Evaluation'],
};

export const researchInterests: ResearchInterest[] = [
  {
    topic: 'LLM Vulnerability Detection',
    description:
      'Can language models serve as reliable vulnerability detectors? I am benchmarking open-source LLMs against traditional static analysis tools to understand where they succeed and where they fail.',
  },
  {
    topic: 'Adversarial Machine Learning',
    description:
      'Understanding how adversarial inputs can deceive AI systems — and developing robust defense mechanisms that hold up under real-world attack conditions.',
  },
  {
    topic: 'AI Red Teaming',
    description:
      'Systematically probing AI systems for failure modes. I am interested in structured methodologies for finding and documenting model vulnerabilities before they can be exploited.',
  },
  {
    topic: 'Cloud Security Architecture',
    description:
      'Designing cloud-native systems where security is integrated at the infrastructure level. Exploring how zero-trust principles apply to AI-enabled cloud environments.',
  },
  {
    topic: 'Secure Intelligent Systems',
    description:
      'Building AI systems that are secure by design — not as an afterthought. This means threat modeling at the system level, not just the model level.',
  },
  {
    topic: 'AI Safety & Alignment',
    description:
      'From a security engineering perspective, I study AI safety as an extension of systems security: what happens when an intelligent system behaves outside its intended operational parameters?',
  },
];

export const researchTimeline = [
  {
    year: '2025',
    title: 'Independent research begins',
    description: 'Literature review: ML-based malware detection',
    future: false,
  },
  {
    year: '2025',
    title: 'LLM vulnerability detection project initiated',
    description: 'Research repository created on GitHub',
    future: false,
  },
  {
    year: '2026',
    title: '[Planned] Faculty collaboration at UBIT',
    description: 'Establish formal research collaboration',
    future: true,
  },
  {
    year: '2026',
    title: '[Planned] Formal thesis topic selection',
    description: 'Define and scope thesis research question',
    future: true,
  },
  {
    year: '2027',
    title: '[Planned] Thesis submission',
    description: 'Complete undergraduate thesis defense',
    future: true,
  },
  {
    year: '2027',
    title: '[Planned] Conference paper submission',
    description: 'Submit findings to a peer-reviewed venue',
    future: true,
  },
  {
    year: '2028',
    title: 'PhD application (Fall 2028)',
    description: 'Apply to US PhD programs in AI Security',
    future: true,
  },
];

export const readingList: ResearchPaper[] = [
  {
    title: 'Universal and Transferable Adversarial Attacks on Aligned Language Models',
    authors: 'Zou, A., Wang, Z., Kolter, J. Z., & Fredrikson, M.',
    venue: 'arXiv, 2023',
    reason:
      'Understanding how adversarial attacks transfer across LLMs is foundational to my research on vulnerability detection.',
    url: 'https://arxiv.org/abs/2307.15043',
  },
  {
    title: 'Red Teaming Language Models to Reduce Harms: Methods, Scaling Behaviors, and Lessons Learned',
    authors: 'Ganguli, D., et al.',
    venue: 'arXiv, 2022',
    reason:
      'Exploring structured red-teaming methodologies that could be adapted for security vulnerability detection in code.',
    url: 'https://arxiv.org/abs/2209.07858',
  },
  {
    title: 'Security Implications of Large Language Models: A Systematic Review',
    authors: 'Various',
    venue: 'Multiple venues, 2023-2024',
    reason:
      'Establishing a comprehensive view of the current landscape of LLM security research and identifying gaps my work can address.',
  },
  {
    title: 'Evaluating Large Language Models Trained on Code',
    authors: 'Chen, M., et al.',
    venue: 'arXiv, 2021',
    reason:
      'Codex and similar models form the foundation of code-capable LLMs — evaluating their security awareness is critical context for my experiments.',
    url: 'https://arxiv.org/abs/2107.03374',
  },
  {
    title: 'Do Users Write More Insecure Code with AI Assistants?',
    authors: 'Sandoval, G., et al.',
    venue: 'ACM CCS, 2023',
    reason:
      'Directly relevant to my thesis — if users generate less secure code with AI, we need automated vulnerability detection for AI-generated code.',
  },
];

export const researchSkills = [
  'Empirical Methods',
  'Literature Review',
  'Research Gap Analysis',
  'Python for ML Experimentation',
  'Security Assessment',
  'Adversarial Evaluation',
];
