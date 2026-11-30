import type { Project } from './projects';

export interface FAQItem {
  question: string;
  answer: string;
}

export const homeFaqs: FAQItem[] = [
  {
    question: 'Who is Priyanshu Chawda?',
    answer:
      'Priyanshu Chawda is a Computer Engineering student in Pune, India, interested in native systems, Android software, developer tools, machine learning evaluation and hardware experiments.',
  },
  {
    question: 'What does Priyanshu Chawda build?',
    answer:
      'Priyanshu works on software projects spanning native systems, Android applications, developer tools, machine learning evaluation and hardware experiments.',
  },
  {
    question: 'Which technologies does Priyanshu use?',
    answer:
      'Priyanshu explores C++, Kotlin, TypeScript, Python, native Windows and Android development, developer tools, local inference and embedded systems.',
  },
  {
    question: 'How can someone contact Priyanshu Chawda?',
    answer:
      'Contact Priyanshu Chawda by email at hellopriyanshu4@gmail.com or through LinkedIn at linkedin.com/in/priyanshuchawda.',
  },
];

export const servicesFaqs: FAQItem[] = [
  {
    question: 'What engineering topics does Priyanshu explore?',
    answer:
      'The portfolio represents interests in native systems, Android applications, developer infrastructure, machine learning evaluation and embedded experiments. It is not a list of professional service offerings.',
  },
  {
    question: 'What is an MCP server used for?',
    answer:
      'An MCP server exposes tools, resources, and workflows to AI agents through a structured protocol, making it easier for assistants to interact with APIs, repositories, files, and internal systems safely.',
  },
  {
    question: 'What makes a full-stack AI application production-ready?',
    answer:
      'A software project should make its capabilities, evidence, limitations and validation conditions clear. No single test or demonstration establishes production reliability.',
  },
];

export function getProjectFaqs(project: Project): FAQItem[] {
  return [
    {
      question: `What is ${project.title}?`,
      answer: `${project.title}: ${project.summary} The project uses ${project.tech.join(', ')} and is positioned as ${project.subtitle}.`,
    },
    {
      question: `What problem does ${project.title} solve?`,
      answer: project.problem,
    },
    {
      question: `How does ${project.title} work?`,
      answer: `${project.solution} The implementation focuses on ${project.caseStudy.architecture.join('; ').toLowerCase()}.`,
    },
  ];
}
