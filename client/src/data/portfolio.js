/**
 * Single source of truth for all portfolio content.
 * Edit this file to update text, skills, experience, projects, education, or links.
 *
 * Intentionally omitted (add here once ready and uncomment in components if desired):
 * - phone number (kept private by design)
 * - GitHub profile URL (not yet provided)
 * - Project live demo / repository links & screenshots (not yet provided)
 */

export const portfolio = {
  personal: {
    name: 'Azhagumalai Krishnan',
    shortName: 'Azhagumalai',
    initials: 'AK',
    role: 'Full Stack Developer',
    tagline:
      'React, Node.js and WordPress developer building responsive web applications.',
    resumeUrl: '/resume.pdf',
    resumeFileName: 'Azhagumalai_Krishnan_Resume.pdf',
    email: 'malaiazhagu750@gmail.com',
    linkedin: 'https://linkedin.com/in/azhagumalai-krishnan-05b9252a0',
    whatsappUrl: 'https://wa.me/919361939076',
    whatsappMessage:
      'Hi Azhagumalai, I visited your portfolio and would like to connect.',
  },

  navLinks: [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Education', href: '#education' },
  ],

  about: {
    eyebrow: 'About',
    heading: 'Crafting reliable web applications from interface to database.',
    paragraphs: [
      'I am a Full Stack Developer with 1.5+ years of professional experience alongside a 6-month internship, focused on building responsive, user-friendly web applications across the JavaScript ecosystem and WordPress.',
      'My day-to-day work spans front-end UI development, REST API integration, database operations, authentication workflows, debugging, and cross-device responsiveness—bringing clean structure to both code and interface.',
    ],
    highlights: [
      {
        label: 'Experience',
        value: '1.5+ yrs',
        detail: 'Plus 6-month internship',
      },
      {
        label: 'Core Focus',
        value: 'Full Stack',
        detail: 'React, Node.js & WordPress',
      },
    ],
    capabilities: [
      'Responsive UI & Reusable Components',
      'REST API Integration & CRUD',
      'Database Design & Operations',
      'JWT Authentication Flows',
      'Testing, Debugging & Layout Fixes',
      'WordPress Customization & Updates',
    ],
  },

  skills: {
    eyebrow: 'Skills',
    heading: 'Technologies & tools I work with.',
    description:
      'Grouped across front-end interfaces, server-side APIs, CMS workflows, databases, and developer tooling.',
    groups: [
      {
        id: 'frontend',
        title: 'Frontend',
        subtitle: 'Interfaces & styling',
        items: [
          { name: 'HTML5', iconKey: 'html5', color: '#E34F26' },
          { name: 'CSS3', iconKey: 'css3', color: '#38BDF8' },
          { name: 'JavaScript (ES6+)', iconKey: 'javascript', color: '#F7DF1E' },
          { name: 'TypeScript', iconKey: 'typescript', color: '#3178C6' },
          { name: 'React.js', iconKey: 'react', color: '#61DAFB' },
          { name: 'Bootstrap', iconKey: 'bootstrap', color: '#9D7BFF' },
          { name: 'Tailwind CSS', iconKey: 'tailwind', color: '#38BDF8' },
        ],
      },
      {
        id: 'backend',
        title: 'Backend',
        subtitle: 'APIs, servers & auth',
        items: [
          { name: 'Node.js', iconKey: 'nodejs', color: '#68A063' },
          { name: 'Express.js', iconKey: 'express', color: '#F1F5FF' },
          { name: 'PHP', iconKey: 'php', color: '#9DA6F0' },
          { name: 'REST APIs', iconKey: 'restapi', color: '#22D3EE' },
          { name: 'JWT Authentication', iconKey: 'jwt', color: '#C084FC' },
        ],
      },
      {
        id: 'cms',
        title: 'CMS',
        subtitle: 'Content & custom sites',
        items: [{ name: 'WordPress', iconKey: 'wordpress', color: '#48A9D6' }],
      },
      {
        id: 'database',
        title: 'Database',
        subtitle: 'Relational & document data',
        items: [
          { name: 'MongoDB', iconKey: 'mongodb', color: '#47A248' },
          { name: 'MySQL', iconKey: 'mysql', color: '#4EA0C8' },
        ],
      },
      {
        id: 'tools',
        title: 'Tools',
        subtitle: 'Version control & workflow',
        items: [
          { name: 'Git', iconKey: 'git', color: '#F05032' },
          { name: 'GitHub', iconKey: 'github', color: '#F1F5FF' },
          { name: 'Postman', iconKey: 'postman', color: '#FF6C37' },
          { name: 'VS Code', iconKey: 'vscode', color: '#38A5F5' },
        ],
      },
    ],
  },

  experience: {
    eyebrow: 'Experience',
    heading: 'Where I have contributed.',
    description: 'Roles ordered from most recent to earliest.',
    items: [
      {
        id: 'creative-point',
        company: 'Creative Point',
        role: 'Web Developer',
        period: '4 months',
        status: 'Current',
        summary:
          'Develops and maintains responsive web pages and reusable UI components, supporting ongoing website updates, layout fixes, and cross-device usability.',
        points: [
          'Responsive page development and reusable UI components',
          'Website updates and layout fixes',
          'Cross-device usability improvements',
        ],
      },
      {
        id: 'nplus-technologies',
        company: 'Nplus Technologies',
        role: 'Full Stack Developer',
        period: '1 year 2 months',
        status: null,
        summary:
          'Built web applications using React, Node.js, Express, and MongoDB with focus on API integration, authentication, databases, and performance.',
        points: [
          'Full-stack web apps with React, Node, Express, and MongoDB',
          'REST API integration and authentication flows',
          'Database operations and performance improvements',
        ],
      },
      {
        id: 'unified-mentor',
        company: 'Unified Mentor Private Limited',
        role: 'Full Stack Developer Intern',
        period: 'Dec 2024 to May 2025',
        status: 'Internship',
        summary:
          'Developed React interfaces backed by REST APIs and MongoDB schemas, practicing end-to-end CRUD workflows, testing, and debugging.',
        points: [
          'React interfaces and REST API consumption',
          'MongoDB schemas and CRUD operations',
          'Testing and debugging across features',
        ],
      },
    ],
  },

  projects: {
    eyebrow: 'Projects',
    heading: 'Selected work.',
    description:
      'Production applications, client websites, and full-stack learning projects built with modern web technologies.',
    items: [
      {
        id: 'food-app',
        title: 'Food App',
        category: 'Full Stack Platform',
        description:
          'Food ordering platform featuring restaurant listings, browsable menus, order placement, and order tracking.',
        tech: ['React', 'Node', 'Express', 'MongoDB'],
        accent: 'indigo',
      },
      {
        id: 'mobility-platforms',
        title: '23 Cabs / Xmoveon',
        category: 'Mobility & Booking',
        description:
          'Cab booking and mobility platforms covering ride, driver, booking, and trip management workflows.',
        tech: ['React', 'Node', 'Express', 'MongoDB'],
        accent: 'cyan',
      },
      {
        id: 'business-logistics',
        title: 'CKC / Navn & Go / VYD',
        category: 'Business & Logistics',
        description:
          'Business, logistics, and service management applications engineered for structured day-to-day operations.',
        tech: ['React', 'Node', 'Express', 'MongoDB', 'TypeScript'],
        accent: 'indigo',
      },
      {
        id: 'wordpress-websites',
        title: 'WordPress Websites',
        category: 'CMS & Web Development',
        description:
          'Custom page creation, responsive layouts, ongoing content updates, and UI customization for web properties.',
        tech: ['WordPress', 'HTML', 'CSS', 'JavaScript', 'PHP'],
        accent: 'cyan',
      },
      {
        id: 'internship-projects',
        title: 'Internship Projects',
        category: 'Full Stack Practice',
        description:
          'A suite of CRUD applications including a To-Do List, Expense Tracker, and Student Management System.',
        tech: ['React', 'Node', 'Express', 'MongoDB'],
        accent: 'indigo',
      },
    ],
  },

  education: {
    eyebrow: 'Education',
    heading: 'Academic background.',
    items: [
      {
        degree: 'B.Sc. Computer Science',
        period: '2022 to 2025',
        institution:
          'Sri Ramakrishna Mission Vidyalaya College of Arts and Science',
        university: 'Bharathiar University',
      },
    ],
  },

  contact: {
    eyebrow: 'Contact',
    heading: 'Let us build something thoughtful together.',
    description:
      'Have a project, role, or collaboration in mind? Send a message using the form or reach out directly via email or LinkedIn.',
  },

  /**
   * Icons displayed orbiting the 3D wireframe icosahedron in the hero.
   * Keep the list balanced so desktop stays refined and mobile subsets cleanly.
   */
  heroOrbitIcons: [
    { name: 'React', iconKey: 'react', color: '#61DAFB', angle: 0, yOffset: 0.45, radius: 2.35 },
    { name: 'Node.js', iconKey: 'nodejs', color: '#68A063', angle: 1.05, yOffset: -0.55, radius: 2.5 },
    { name: 'JavaScript', iconKey: 'javascript', color: '#F7DF1E', angle: 2.09, yOffset: 0.72, radius: 2.25 },
    { name: 'MongoDB', iconKey: 'mongodb', color: '#47A248', angle: 3.14, yOffset: -0.25, radius: 2.45 },
    { name: 'TypeScript', iconKey: 'typescript', color: '#3178C6', angle: 4.19, yOffset: 0.35, radius: 2.32 },
    { name: 'WordPress', iconKey: 'wordpress', color: '#48A9D6', angle: 5.24, yOffset: -0.7, radius: 2.42 },
  ],
};
