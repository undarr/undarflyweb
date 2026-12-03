// Mirrors the WordPress "undarflyv1" menu. Paths keep the original page slugs.
export const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Profile', to: '/profile' },
  { label: 'Story', to: '/story' },
  {
    label: 'Projects',
    to: '/projects',
    children: [
      { label: 'Algeble 1 & 2', to: '/algeble' },
      { label: 'Decryptinator', to: '/decryptinator' },
      { label: 'UCM', to: '/ucm' },
    ],
  },
]

export const undarflow = { label: 'Undarflow', href: 'https://flow.undarr.com/' }
