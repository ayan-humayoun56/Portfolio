import type { Project } from '@/types';

export const projects: Project[] = [
  {
    id: 'llm-vuln-research',
    title: 'LLM Vulnerability Detection Research',
    category: 'Research',
    status: 'active',
    description:
      'Investigating whether open-source LLMs can reliably detect security vulnerabilities in codebases using structured prompting strategies — zero-shot, few-shot, chain-of-thought, and role prompting.',
    stack: ['Python', 'HuggingFace', 'LLM APIs'],
    links: {
      github: 'https://github.com/ayan-humayoun56/LLM-vuln-research',
    },
    featured: true,
  },
  {
    id: 'malware-detection-ml',
    title: 'Malware Detection Using Machine Learning',
    category: 'ML',
    status: 'in-progress',
    description:
      'Building a classifier for malware detection using static analysis features extracted from PE files. Evaluating multiple ML algorithms for detection accuracy.',
    stack: ['Python', 'Scikit-learn'],
    links: {},
    featured: true,
  },
  {
    id: 'aws-cloud-labs',
    title: 'AWS Cloud Learning & Hands-On Labs',
    category: 'Infrastructure',
    status: 'completed',
    description:
      'Collection of hands-on AWS labs covering EC2, S3, IAM, VPC, CloudWatch, and security group configurations. Demonstrates practical cloud infrastructure knowledge.',
    stack: ['AWS', 'EC2', 'S3', 'IAM', 'VPC', 'CloudWatch'],
    links: {
      github: 'https://github.com/ayan-humayoun56',
    },
  },
  {
    id: 'enterprise-network-vlan',
    title: 'Enterprise Network with Inter-VLAN Routing',
    category: 'Infrastructure',
    status: 'completed',
    description:
      'Designed a 3-department office network (HR, IT, Finance) with inter-VLAN routing using router-on-a-stick topology in Cisco Packet Tracer.',
    stack: ['Cisco Packet Tracer', 'VLAN', 'Router-on-a-stick'],
    links: {},
  },
  {
    id: 'scalable-office-network',
    title: 'Scalable Office Network Using VLANs',
    category: 'Infrastructure',
    status: 'completed',
    description:
      'Implemented a scalable office network architecture using VLAN segmentation for traffic isolation and improved network performance.',
    stack: ['Cisco Packet Tracer'],
    links: {},
  },
  {
    id: 'secure-multi-router-routing',
    title: 'Secure Multi-Router Static Routing',
    category: 'Infrastructure',
    status: 'completed',
    description:
      'Configured secure static routing across multiple routers with access control lists and proper subnetting for enterprise environments.',
    stack: ['Cisco Packet Tracer'],
    links: {},
  },
  {
    id: 'social-network-analysis',
    title: 'Social Network Analysis Using Graph Data Structures',
    category: 'ML',
    status: 'completed',
    description:
      'University project implementing graph-based social network analysis with Python. Analyzed network centrality, community structure, and connectivity patterns.',
    stack: ['Python'],
    links: {
      github: 'https://github.com/ayan-humayoun56',
    },
  },
  {
    id: 'comptia-security-notes',
    title: 'CompTIA Security+ Notes Repository',
    category: 'Security',
    status: 'ongoing',
    description:
      'Structured study notes from Professor Messer\'s CompTIA Security+ course. Comprehensive coverage of security fundamentals, threats, and best practices.',
    stack: ['Markdown', 'GitHub'],
    links: {
      github: 'https://github.com/ayan-humayoun56/Comptia-Security-Professor-Messor',
    },
  },
];

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured).slice(0, 3);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.id === slug);
}
