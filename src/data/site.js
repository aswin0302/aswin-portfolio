/* Site-wide content: identity, navigation, hero, about, contact. */

export const site = {
  name: 'Aswin D.',
  role: 'UI/UX & Visual Designer',
  currentRole: 'Website & Visual Designer',
  currentCompany: 'Thinksoft Digital Solutions',
  links: {
    linkedin: 'https://linkedin.com/in/aswin03',
    behance: 'https://behance.net/aswind9',
    // Add your public email to show it in Contact, e.g. 'hello@example.com'
    email: null,
  },
}

export const nav = [
  { label: 'Work', href: '/#work' },
  { label: 'About', href: '/#about' },
  { label: 'Process', href: '/#process' },
  { label: 'Experience', href: '/#experience' },
]

export const hero = {
  eyebrow: `${site.role} — currently at ${site.currentCompany}`,
  // Each array item renders as one masked line.
  headline: ['Interfaces that', 'make sense.', 'Visuals that', 'make an impression.'],
  // Index of lines rendered in the accent colour
  accentLines: [2, 3],
  intro:
    'I’m Aswin D., a UI/UX and Visual Designer creating dashboards, mobile apps and websites — from user flows and wireframes to polished, responsive interfaces built in React.',
  // Hero composition layers — references into src/data/projects.js
  layers: {
    back: { project: 'pinnacle', media: 'desktop' },
    mid: { project: 'employee-management', media: 'desktop' },
    front: { project: 'employee-management', media: 'mobile' },
  },
}

export const about = {
  statement:
    'I design digital products that feel clear and considered — dashboards that organise complex information, mobile apps that stay simple, and websites that present products with confidence. With a background in computer science and a practice that spans UI/UX, web, graphic design and video, I work from the first user flow to the final pixel, and often build what I design.',
  spec: [
    { label: 'Education', value: 'M.Sc. Computer Science (2024)', detail: 'St. Joseph’s College, Tiruchirappalli' },
    { label: 'Currently', value: site.currentRole, detail: `${site.currentCompany}, Ramanathapuram` },
    { label: 'Focus', value: 'UI/UX · Visual · Web', detail: 'Also graphic design & video editing' },
  ],
}

export const contact = {
  heading: ['Let’s build', 'something clear.'],
  intro:
    'Have a product, website or visual project in mind? I’d be glad to hear about it.',
}
