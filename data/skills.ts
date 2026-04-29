// data/skills.ts
import { Skill } from '../types';

export const skills: Skill[] = [
  {
    category: 'Frontend',
    icon: '🖥️',
    color: 'cyan',
    tags: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3']
  },
  {
    category: 'Backend',
    icon: '⚙️',
    color: 'violet',
    tags: ['Node.js', 'Express.js', 'REST APIs', 'JWT', 'Middleware']
  },
  {
    category: 'Database',
    icon: '🗄️',
    color: 'green',
    tags: ['MongoDB', 'Mongoose', 'Firebase', 'Database Design']
  },
  {
    category: 'Dev Tools',
    icon: '🛠️',
    color: 'orange',
    tags: ['Git', 'GitHub', 'VS Code', 'Vercel', 'Postman', 'npm']
  },
  {
    category: 'AI Engineering',
    icon: '🧠',
    color: 'ai',
    tags: ['OpenAI API', 'LangChain', 'RAG', 'Embeddings', 'Prompt Engineering'],
    badge: '🔥 Actively Learning'
  },
  {
    category: 'Soft Skills',
    icon: '💡',
    color: 'muted',
    tags: ['Problem Solving', 'Client Comms', 'Self-Learning', 'Shipping Fast']
  },
];
