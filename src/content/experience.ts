import type { ExperienceItem } from './types';

export const experience: ExperienceItem[] = [
  {
    company: 'Repozitory Technologies Pvt. Ltd.',
    role: 'Software Engineer',
    period: 'Jan 2024 – Present',
    projects: [
      {
        name: 'Omnisync',
        summary: 'AI-enabled accounting and inventory ERP for steel industries',
        highlights: [
          'Designed and built from scratch a full-stack ERP for steel manufacturing, now in production with **10 organisations (150–200 users)**.',
          'Built an MCP server with FastMCP and Express over stateless Streamable HTTP, secured by a **custom OAuth 2.1 authorization server** (PKCE, dynamic client registration, token rotation), so AI assistants like Claude can query live ERP data scoped to one organisation.',
          'Developed a RAG-powered in-app help assistant that answers questions from product documentation using semantic search.',
          'Modelled end-to-end workflows from raw sheets and coils to finished pipe production, with sales and purchase modules, reducing manual tracking errors by **~60%**.',
          'Added Redis caching for reports and dashboards, and real-time production and inventory updates with Socket.IO.',
        ],
        stack: [
          'React',
          'TypeScript',
          'Express',
          'PostgreSQL',
          'Redis',
          'Socket.IO',
          'Anthropic',
          'OpenAI Embeddings',
          'pgvector',
          'FastMCP',
          'OAuth 2.1',
        ],
      },
      {
        name: 'Cooler Master',
        summary:
          'E-commerce and brand management platform for a Japanese apparel brand',
        highlights: [
          'Architected a full-stack e-commerce and CMS platform with JWT authentication, Stripe payments and role-based administration.',
        ],
        stack: [
          'Next.js',
          'TypeScript',
          'Express',
          'MongoDB',
          'Mongoose',
          'Stripe',
          'Tailwind CSS',
        ],
      },
      {
        name: 'WaahBooks',
        summary:
          'Accounting and inventory ERP for the wholesale pharmaceutical market',
        highlights: [
          'Designed and developed from scratch with multi-user support, sales and purchase management, E-Invoicing and E-Way Bill management, and detailed GST reports.',
        ],
        stack: [
          'React',
          'TypeScript',
          'Express',
          'PostgreSQL',
          'Sequelize',
          'Tailwind CSS',
        ],
      },
    ],
  },
  {
    company: 'Croxaint Digital Pvt. Ltd.',
    role: 'MERN Stack Developer Intern',
    period: 'Oct 2022 – Jan 2023',
    highlights: [
      'Built responsive, cross-browser web pages and improved user engagement by **~20%** through UI/UX and frontend performance work.',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
  },
];
