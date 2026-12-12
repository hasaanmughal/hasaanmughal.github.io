import { fallbackProjects } from './projects.js';

export const SITE_URL = 'https://hasaanmughal.github.io';

export const routeMeta = {
  '/': {
    title: 'Hassaan Mughal | AI Engineer & Full-Stack Developer',
    description: 'Explore Hassaan Mughal’s portfolio of MERN web applications, AI projects, and UI/UX design. View selected work, technical skills, and contact details.',
  },
  '/about/': {
    title: 'About Hassaan Mughal | AI & MERN Stack Developer',
    description: 'Meet Hassaan Mughal, an AI and full-stack developer studying Computer Science at FAST NUCES. Explore his MERN expertise, education, skills, and resume.',
  },
};

export function canonicalPath(pathname) {
  return pathname.replace(/\/+$/, '') === '/about' ? '/about/' : '/';
}

export function structuredData(pathname) {
  const path = canonicalPath(pathname);
  const page = routeMeta[path];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: 'Hassaan Mughal',
        url: `${SITE_URL}/`,
        jobTitle: 'AI Engineer & Full-Stack Developer',
        description: 'AI engineer and full-stack developer specializing in MERN applications and AI-powered solutions.',
        sameAs: [
          'https://github.com/hasaanmughal',
          'https://www.linkedin.com/in/hassaan-mughal-605603249/',
          'https://www.instagram.com/hasaannmughal/',
          'https://x.com/hassaanmughal_',
        ],
        knowsAbout: ['AI Engineering', 'Full-Stack Development', 'MongoDB', 'Express.js', 'React', 'Node.js', 'Python', 'UI/UX Design'],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: 'Hassaan Mughal Portfolio',
        publisher: { '@id': `${SITE_URL}/#person` },
        inLanguage: 'en',
      },
      {
        '@type': path === '/about/' ? 'AboutPage' : 'ProfilePage',
        '@id': `${SITE_URL}${path}#webpage`,
        url: `${SITE_URL}${path}`,
        name: page.title,
        description: page.description,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': `${SITE_URL}/#person` },
        inLanguage: 'en',
        ...(path === '/about/' ? { breadcrumb: { '@id': `${SITE_URL}/about/#breadcrumb` } } : {}),
      },
      ...(path === '/' ? [{
        '@type': 'ItemList',
        '@id': `${SITE_URL}/#selected-work`,
        name: 'Selected projects by Hassaan Mughal',
        itemListElement: fallbackProjects.map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'CreativeWork',
            name: project.title,
            description: project.description,
            image: new URL(project.imageUrl, SITE_URL).href,
            creator: { '@id': `${SITE_URL}/#person` },
            ...(project.url ? { url: project.url } : {}),
          },
        })),
      }] : []),
      ...(path === '/about/' ? [{
        '@type': 'BreadcrumbList',
        '@id': `${SITE_URL}/about/#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'About Hassaan Mughal', item: `${SITE_URL}/about/` },
        ],
      }] : []),
    ],
  };
}
