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

export const projects = [
  {
    name: 'TOMI',
    art: 'chat',
    text: 'A cross-chain mobile wallet that is now part of the TOMI Web3 SuperApp, where people chat and send crypto in the same conversation.',
    tags: ['Cross-chain', 'Mobile wallet', 'Chat payments'],
    href: 'https://tomi.com/',
    link: 'Visit tomi.com',
  },
  {
    name: 'Triskel Wallet',
    art: 'swap',
    text: 'A self-custody wallet to store, buy, send and swap tokens on multiple chains.',
    tags: ['Self-custody', 'Token swaps', 'iOS'],
    href: 'https://apps.apple.com/app/id6449494626',
    link: 'View on the App Store',
  },
  {
    name: 'Valereum V-Wallet',
    art: 'approve',
    text: 'A non-custodial mobile wallet for managing digital assets, announced by Valereum with Antier in July 2024.',
    tags: ['Non-custodial', 'Digital assets', 'Mobile'],
    href: 'https://www.aquis.eu/stock-exchange/announcements/4711643',
    link: 'Read the announcement',
  },
];

export const moreProjects = [
  { name: 'Alphax', text: 'Backend infrastructure for decentralized finance.', kind: 'DeFi' },
  { name: 'Car Rental', text: 'Web application with booking and admin features.', kind: 'Web app' },
  { name: 'Personal React projects', text: 'Front ends in React.js, HTML and CSS, built independently with AI tools.', kind: 'In progress' },
];

export const ai = [
  { verb: 'Build', text: 'Front ends in React.js, HTML and CSS, built independently with AI tools.', file: 'booking-form.tsx', code: ['  export function BookingForm({ car }) {', '+   const { dates, setDates } = useDates()', '+   return <Calendar value={dates}', '+     onChange={setDates} />', '  }'] },
  { verb: 'Debug', text: 'AI coding tools used on the job at Antier Solutions to speed up debugging.', file: 'transfer.worker.ts', code: ['  async process(job) {', '-   await chain.send(job.data)', '+   if (await seen(job.id)) return', '+   await chain.send(job.data)', '  }'] },
  { verb: 'Optimize', text: 'The same tools applied to performance work, backed by hands-on tuning of queries and caches.', file: 'add-index.sql', code: ['  -- transfers by wallet, newest first', '+ CREATE INDEX transfers_wallet_idx', '+   ON transfers (wallet_id,', '+     created_at DESC);', '  ANALYZE transfers;'] },
];
export const aiTools = ['Claude', 'Cursor', 'OpenAI Codex', 'ChatGPT'];

export const needs = [
  { id: 'wallet', label: 'A crypto wallet', proof: 'At Antier Solutions, Anjali implemented cross-chain transactions and dApp integrations, and built JWT-secured backends for blockchain apps on Android and iOS.' },
  { id: 'pay', label: 'Payments', proof: 'Works with Stripe, PayPal and Razorpay, plus SendGrid, Twilio and two-factor authentication.' },
  { id: 'scale', label: 'High-volume services', proof: 'Designed and optimized Node.js microservices for high-volume blockchain transactions, on Kafka, ZooKeeper, Redis and RabbitMQ.' },
  { id: 'admin', label: 'An API and admin panel', proof: 'At Tricky Websolutions, Anjali built REST APIs for user, content and workflow management, and the backends of admin dashboards.' },
];

// [technology, needs it serves]
export const stack: { group: string; items: [string, string][] }[] = [
  { group: 'Backend', items: [['Node.js', 'wallet pay scale admin'], ['TypeScript', 'wallet pay scale admin'], ['JavaScript', 'admin'], ['NestJS', 'wallet pay scale admin'], ['Express.js', 'admin'], ['REST APIs', 'wallet pay admin'], ['Microservices', 'wallet scale'], ['JWT authentication', 'wallet pay admin'], ['Socket.IO', 'wallet scale']] },
  { group: 'Data', items: [['PostgreSQL', 'pay admin'], ['MongoDB', 'wallet admin'], ['MySQL', 'admin'], ['Redis', 'scale wallet'], ['Sequelize', 'admin']] },
  { group: 'Queues', items: [['Apache Kafka', 'scale wallet'], ['RabbitMQ', 'scale'], ['BullMQ', 'scale pay'], ['Apache ZooKeeper', 'scale']] },
  { group: 'Payments and messaging', items: [['Stripe', 'pay'], ['PayPal', 'pay'], ['Razorpay', 'pay'], ['Twilio', 'pay'], ['SendGrid', 'pay admin'], ['Two-factor authentication', 'pay wallet admin']] },
  { group: 'Blockchain', items: [['Fireblocks', 'wallet'], ['Bitcoin', 'wallet'], ['Ethereum', 'wallet'], ['Solana', 'wallet'], ['Polygon', 'wallet'], ['TRON', 'wallet'], ['BNB Chain', 'wallet'], ['Avalanche', 'wallet']] },
  { group: 'Cloud and testing', items: [['AWS', 'scale'], ['Docker', 'scale'], ['CI/CD', 'scale'], ['Unit testing', 'scale pay'], ['Firebase', 'wallet'], ['Git', ''], ['GitHub', ''], ['GitLab', '']] },
  { group: 'Front end, working knowledge', items: [['React.js', 'admin'], ['Next.js', 'admin'], ['HTML5', 'admin'], ['CSS', 'admin']] },
];

export const jobs = [
  {
    company: 'Antier Solutions', dates: 'May 2023 – Nov 2026', role: 'Node.js Developer, Mohali',
    points: ['Designed and optimized microservices for high-volume blockchain transactions.', 'Implemented cross-chain transactions, real-time notifications and dApp integrations.', 'Built JWT-secured backends for blockchain apps on Android and iOS.', 'Worked on distributed systems with Kafka, ZooKeeper, Redis and RabbitMQ.', 'Worked with QA and DevOps on CI/CD pipelines and test automation.'],
  },
  {
    company: 'Tricky Websolutions', dates: 'Apr 2021 – Apr 2023', role: 'Node.js Developer, Mohali (company is now Elyria Software)',
    points: ['Built and maintained REST APIs for user, content and workflow management.', 'Made APIs faster by optimizing database queries and caching.', 'Built backend services for web applications and admin dashboards.', 'Integrated third-party APIs to extend application features.'],
  },
];

export const education = [
  ['Master of Computer Applications', 'Govt. PG College Dharamshala, Himachal Pradesh'],
  ['Bachelor of Computer Applications', 'Pandit Sant Ram Degree College, Baijnath'],
  ['Claude 101', 'Certification'],
];

export const strip = ['Node.js', 'NestJS', 'TypeScript', 'Apache Kafka', 'Redis', 'PostgreSQL', 'MongoDB', 'Docker', 'Stripe', 'Ethereum'];
