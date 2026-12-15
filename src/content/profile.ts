import type { Profile } from './types';

export const profile: Profile = {
  name: 'Hemant Kaushik',
  headline: 'Full-Stack + AI Engineer',
  pitch:
    'I build production ERPs and wire AI into them, from PostgreSQL schemas and real-time dashboards to MCP servers and RAG assistants.',
  status: 'Open to opportunities',
  location: 'Jewar, Uttar Pradesh, India',
  timeZone: 'Asia/Kolkata',
  email: 'kaushikhemant166@gmail.com',
  resume: {
    href: '/resume/Hemant-Kaushik-CV.pdf',
    fileName: 'Hemant-Kaushik-CV.pdf',
  },
  bio: [
    'I am a full-stack software engineer with 3 years of experience building production web applications with React, Node.js, PostgreSQL and Python, and shipping AI features inside them.',
    'At Repozitory Technologies I designed and built Omnisync, an accounting and inventory ERP for steel manufacturing that is now in production with 10 organisations. I added an MCP server secured by a custom OAuth 2.1 authorization server, so AI assistants like Claude can safely query live ERP data, and RAG assistants built on OpenAI embeddings and pgvector.',
    'I enjoy taking products from a blank page to production and solving the messy business problems in between.',
  ],
  stats: [
    { value: '3 yrs', label: 'building production software' },
    { value: '10 orgs', label: 'running my ERP in production' },
    { value: '150–200', label: 'active users served' },
    { value: '3', label: 'products delivered end-to-end' },
  ],
  aiStack: [
    'Anthropic Claude',
    'OpenAI',
    'RAG',
    'pgvector',
    'MCP',
    'LangGraph',
  ],
  learning: ['Agentic AI', 'Multi-agent systems', 'AI automation'],
  socials: [
    {
      key: 'github',
      label: 'GitHub',
      href: 'https://github.com/hemant-kaushik',
    },
    {
      key: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/hemant-kaushik17/',
    },
    { key: 'email', label: 'Email', href: 'mailto:kaushikhemant166@gmail.com' },
  ],
};
