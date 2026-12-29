// All site content lives here. Everything comes from Anjali's resume or the linked product pages.
export const person = {
  name: 'Anjali Rana',
  role: 'Backend-focused full stack developer',
  place: 'Mohali, India',
  email: 'anjaliranaa0430@gmail.com',
  linkedin: 'https://linkedin.com/in/anjali-rana-38b701244',
  description:
    'Anjali Rana is a backend-focused full stack developer in Mohali, India, with 5+ years building Node.js APIs, microservices, crypto wallets and payment flows, and using Claude, Cursor and Codex to ship faster.',
};

export const builds = ['REST APIs', 'crypto wallets', 'payment flows', 'microservices', 'admin panels'];

export const facts = [
  ['5+', 'years as a Node.js developer'],
  ['3', 'crypto wallet products'],
  ['7', 'blockchains I work with'],
];

export const services = [
  { icon: 'wallet', title: 'Crypto wallet backends', text: 'Cross-chain transactions, dApp integrations and real-time notifications.', proof: 'Done at Antier Solutions for Android and iOS apps', tech: ['Ethereum', 'Solana', 'Bitcoin', 'Polygon'] },
  { icon: 'credit-card', title: 'Payments and integrations', text: 'Payment gateways, email, SMS and two-factor login, connected to your product.', proof: 'Hands-on with three payment gateways', tech: ['Stripe', 'PayPal', 'Razorpay', 'Twilio'] },
  { icon: 'boxes', title: 'Microservices that scale', text: 'Services, queues and caches built to handle a high volume of transactions.', proof: 'Done at Antier Solutions for blockchain traffic', tech: ['Node.js', 'Apache Kafka', 'RabbitMQ', 'Redis'] },
  { icon: 'layout-dashboard', title: 'APIs and admin panels', text: 'Secure REST APIs for users, content and workflows, and the dashboards on top.', proof: 'Done at Tricky Websolutions for web apps', tech: ['NestJS', 'PostgreSQL', 'MongoDB', 'React.js'] },
];

export const aiTools = ['Claude', 'Cursor', 'OpenAI Codex', 'ChatGPT'];
export const ai = [
  { icon: 'hammer', title: 'Build', text: 'I use AI to get from an idea to working code sooner. My own React.js projects are built this way.' },
  { icon: 'bug', title: 'Debug', text: 'I use AI coding tools to trace errors faster. I used them on the job at Antier Solutions.' },
  { icon: 'gauge', title: 'Optimize', text: 'I pair AI with hands-on experience in query tuning and caching to make slow services faster.' },
];

export const skills = [
  { group: 'Back end', items: ['Node.js', 'NestJS', 'Express.js', 'TypeScript', 'JavaScript', 'REST APIs', 'Microservices', 'JWT', 'Socket.IO'] },
  { group: 'AI tools', items: aiTools },
  { group: 'Databases', items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Sequelize'] },
  { group: 'Messaging and queues', items: ['Apache Kafka', 'RabbitMQ', 'BullMQ', 'Apache ZooKeeper'] },
  { group: 'Payments and integrations', items: ['Stripe', 'PayPal', 'Razorpay', 'Twilio', 'SendGrid', 'Two-factor login'] },
  { group: 'Blockchain', items: ['Bitcoin', 'Ethereum', 'Solana', 'Polygon', 'TRON', 'BNB Chain', 'Avalanche', 'Fireblocks'] },
  { group: 'Cloud, DevOps and testing', items: ['AWS', 'Docker', 'Firebase', 'CI/CD', 'Unit testing', 'Git', 'GitHub', 'GitLab'] },
  { group: 'Front end', note: 'Working knowledge', items: ['React.js', 'Next.js', 'HTML5', 'CSS3'] },
];

export const jobs = [
  {
    company: 'Antier Solutions', dates: 'May 2023 – Nov 2026', role: 'Node.js Developer', place: 'Mohali, India',
    points: ['Designed and optimized Node.js microservices for high-volume blockchain transactions.', 'Implemented cross-chain transactions, real-time notifications and dApp integrations.', 'Built backend services with JWT authentication for blockchain apps on Android and iOS.', 'Worked on distributed systems with Kafka, ZooKeeper, Redis and RabbitMQ.', 'Used AI coding tools to speed up debugging and performance work.', 'Worked with QA and DevOps teams on CI/CD pipelines and test automation.'],
  },
  {
    company: 'Tricky Websolutions', dates: 'Apr 2021 – Apr 2023', role: 'Node.js Developer', place: 'Mohali, India. The company is now Elyria Software.',
    points: ['Built and maintained REST APIs with JWT authentication for user, content and workflow management.', 'Improved API performance by optimizing database queries and caching.', 'Built backend services for web applications and admin dashboards.', 'Integrated third-party APIs to extend application features.'],
  },
];

export const projects = [
  { name: 'TOMI', art: 'chat', tags: ['Cross-chain', 'Mobile wallet', 'Web3'], points: ['Cross-chain mobile wallet, now part of the TOMI Web3 SuperApp.', 'People chat and send crypto in the same conversation.'], href: 'https://tomi.com/', link: 'Visit tomi.com' },
  { name: 'Triskel Wallet', art: 'swap', tags: ['Self-custody', 'Token swaps', 'iPhone'], points: ['Self-custody wallet, where users hold their own keys.', 'Store, buy, send and swap tokens in one app.'], href: 'https://apps.apple.com/app/id6449494626', link: 'View on the App Store' },
  { name: 'Valereum V-Wallet', art: 'approve', tags: ['Non-custodial', 'Digital assets', 'Mobile'], points: ['Non-custodial mobile wallet for managing digital assets.', 'Announced by Valereum, with Antier as the developer.'], href: 'https://www.aquis.eu/stock-exchange/announcements/4711643', link: 'Read the announcement' },
];

export const moreProjects = [
  { name: 'Alphax', text: 'Backend infrastructure for decentralized finance (DeFi).' },
  { name: 'Car Rental', text: 'Web application with booking and admin features.' },
  { name: 'Personal React.js projects', text: 'Front ends built independently with AI tools. In progress.' },
];

export const education = [
  { icon: 'graduation-cap', title: 'Master of Computer Applications (MCA)', place: 'Govt. PG College Dharamshala, Himachal Pradesh' },
  { icon: 'graduation-cap', title: 'Bachelor of Computer Applications (BCA)', place: 'Pandit Sant Ram Degree College, Baijnath' },
  { icon: 'award', title: 'Claude 101', place: 'Certification' },
];
