export const profile = {
  name: 'Semih Gungur',
  heroName: ['SEMİH', 'GUNGUR'],
  roles: ['FULL STACK DEVELOPER', 'SYSTEMS & INFRASTRUCTURE'],
  location: 'Mugla, Turkey',
  tagline: 'Builds the app, then runs the server it lives on.',
  year: 2026,
  links: {
    website: { url: 'https://semihgungur.com', label: 'Website', value: 'semihgungur.com', icon: 'globe' },
    github: { url: 'https://github.com/semihgungur', label: 'GitHub', value: '@semihgungur', icon: 'github' },
    instagram: { url: 'https://www.instagram.com/semihgungur/', label: 'Instagram', value: 'Semih Gungur', icon: 'instagram' },
  },
};

export const interests = [
  'Full-stack development',
  'Backend development',
  'Web applications',
  'REST APIs',
  'PHP and JavaScript',
  'Python automation',
  'Server administration',
  'Windows Server and IIS',
  'Cloudflare',
  'Networking and infrastructure',
];

export const projects = [
  {
    id: 'reychi',
    icon: 'bot',
    name: 'Reychi',
    status: 'Active',
    lines: ['Discord moderation and server-management bot, in Turkish and English.', 'The public repository holds its terms of service and privacy policy.'],
    tags: ['JavaScript', 'Node.js', 'discord.js'],
    path: 'semihgungur/reychi-legal',
    url: 'https://github.com/semihgungur/reychi-legal',
  },
  {
    id: 'website',
    icon: 'globe',
    name: 'semihgungur.com',
    status: 'Live',
    lines: ['Portfolio and web design services site with its own admin panel.', 'PHP with JSON storage, no SQL, served behind Cloudflare.'],
    tags: ['PHP', 'JavaScript', 'JSON'],
    path: 'semihgungur.com',
    url: 'https://semihgungur.com',
  },
  {
    id: 'profile',
    icon: 'prompt',
    name: 'This profile',
    status: 'This page',
    lines: ['Every card here is an SVG written by one Node.js script.', 'No frameworks, no widgets, no scripts inside the images.'],
    tags: ['Node.js', 'SVG'],
    path: 'semihgungur/semihgungur',
    url: 'https://github.com/semihgungur/semihgungur',
  },
];

export const stack = [
  { title: 'Languages', items: [['PH', 'PHP'], ['JS', 'JavaScript'], ['PY', 'Python'], ['HT', 'HTML'], ['CS', 'CSS']] },
  { title: 'Backend', items: [['ND', 'Node.js'], ['RE', 'REST APIs'], ['JN', 'JSON'], ['MV', 'MVC']] },
  { title: 'Infrastructure', items: [['WS', 'Windows Server'], ['IS', 'IIS'], ['LX', 'Linux'], ['CF', 'Cloudflare'], ['NW', 'Networking']] },
  { title: 'Tools', items: [['GT', 'Git'], ['GH', 'GitHub'], ['VS', 'VS Code'], ['VT', 'Vite'], ['3J', 'Three.js']] },
];
