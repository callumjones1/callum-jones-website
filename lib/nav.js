// Header menu. Items with `children` get a dropdown; the parent link goes to
// an overview page that lists the children.
export const navItems = [
  { label: 'About', href: '/about' },
  {
    // Addresses keep their earlier names so existing links still work.
    label: 'Research',
    href: '/publications',
    children: [
      { label: 'Publications', href: '/publications/research' },
      { label: 'Commentary', href: '/publications/commentary' },
      { label: 'Presentations', href: '/presentations' },
      { label: 'Editorial & Peer Review', href: '/services' },
    ],
  },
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
  { label: 'Contact', href: '/contact' },
]
