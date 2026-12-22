// Header menu. Items with `children` get a dropdown; the parent link goes to
// an overview page that lists the children.
export const navItems = [
  { label: 'About', href: '/about' },
  {
    label: 'Publications',
    href: '/publications',
    children: [
      { label: 'Research Publications', href: '/publications/research' },
      { label: 'Commentary', href: '/publications/commentary' },
    ],
  },
  { label: 'Presentations', href: '/presentations' },
  { label: 'Services', href: '/services' },
  {
    label: 'Projects',
    href: '/projects',
    children: [
      { label: 'Current Projects', href: '/projects/current' },
      { label: 'Past Projects', href: '/projects/past' },
    ],
  },
  { label: 'Resume', href: '/resume' },
  { label: 'Media', href: '/media' },
]
