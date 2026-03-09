import type { Project } from '../types';

export const projects: Project[] = [
  // ── Professional work ──────────────────────────────────────────────────────
  {
    id: 'inv-1',
    title: 'BundlePush API',
    description:
      'OTA (Over-the-Air) update service for the Involves Stage React Native app. Built from POC to production — handles bundle distribution, versioning, download endpoints, and K8s deployment. Enables the mobile team to ship JS updates without going through app store reviews.',
    tech: ['Node.js', 'TypeScript', 'Kubernetes', 'EKS', 'REST API'],
    company: 'Involves',
    category: 'work',
    status: 'live',
    year: 2025,
  },
  {
    id: 'inv-2',
    title: 'Stage Mobile (React Native)',
    description:
      'Hybrid field promoter app used daily by thousands of trade marketing professionals. Part of the Mobile Core team — responsible for release management (v0.5.x series), architecture migration, test coverage, CI/CD pipelines, and Android/iOS native integrations.',
    tech: ['React Native', 'TypeScript', 'Jest', 'Buildkite', 'Android', 'iOS'],
    company: 'Involves',
    category: 'work',
    status: 'live',
    year: 2025,
  },
  {
    id: 'inv-3',
    title: 'Agile Promoter Android',
    description:
      'Native Android shell for the Involves Stage app. Manages React Native bundle upgrades, custom APK builds per client, GPS data collection improvements, and release automation via Buildkite.',
    tech: ['Kotlin', 'Android', 'React Native', 'Buildkite'],
    company: 'Involves',
    category: 'work',
    status: 'live',
    year: 2025,
  },
  {
    id: 'vm-1',
    title: 'Vende Moda Platform',
    description:
      'Full-stack fashion e-commerce platform serving independent retailers. Led architecture decisions as CTO — catalog management, order processing, seller dashboards, and payment integrations.',
    tech: ['Node.js', 'TypeScript', 'React', 'PostgreSQL', 'Redis'],
    company: 'Vende Moda',
    category: 'work',
    status: 'archived',
    year: 2021,
  },

  // ── Open source ────────────────────────────────────────────────────────────
  {
    id: 'os-1',
    title: 'base-langgraph',
    description:
      'A clean starting point for building stateful AI agents with LangGraph in Node.js. Removes the setup overhead so you can focus on the agent logic.',
    tech: ['Node.js', 'TypeScript', 'LangGraph', 'LangChain'],
    repo: 'https://github.com/alcidesbsilvaneto/base-langgraph',
    category: 'open-source',
    status: 'live',
    year: 2025,
  },
  {
    id: 'os-2',
    title: 'react-native-pagination-dots',
    description:
      'A lightweight, customizable pagination dots component for React Native. Published as an MIT package for onboarding and carousel flows.',
    tech: ['React Native', 'TypeScript'],
    repo: 'https://github.com/alcidesbsilvaneto/react-native-pagination-dots',
    category: 'open-source',
    status: 'live',
    year: 2025,
  },
  {
    id: 'os-3',
    title: 'nvim-whatsapp',
    description:
      'A Neovim plugin for sending and receiving WhatsApp messages without leaving the editor. Because why not.',
    tech: ['Lua', 'Neovim'],
    repo: 'https://github.com/alcidesbsilvaneto/nvim-whatsapp',
    category: 'open-source',
    status: 'live',
    year: 2024,
  },

  // ── Personal ───────────────────────────────────────────────────────────────
  {
    id: 'p-1',
    title: 'react-native-tailwind-bootstrap',
    description:
      'An opinionated React Native boilerplate with Tailwind CSS pre-configured. Cuts the setup boilerplate so you can start building faster.',
    tech: ['React Native', 'TypeScript', 'TailwindCSS'],
    repo: 'https://github.com/alcidesbsilvaneto/react-native-tailwind-bootstrap',
    category: 'personal',
    status: 'live',
    year: 2024,
  },
  {
    id: 'p-2',
    title: 'Personal Site',
    description:
      'This very site. React, Tailwind, Dracula theme. A place for projects and things I care about.',
    tech: ['React', 'TypeScript', 'TailwindCSS', 'Vite'],
    repo: 'https://github.com/alcidesbsilvaneto',
    category: 'personal',
    status: 'wip',
    year: 2025,
  },
];
