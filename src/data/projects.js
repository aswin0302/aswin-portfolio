/* ==================================================================
   PROJECT DATA — the single source of truth for all project content
   and every project image path on the site.

   Adding a screenshot later:
     1. Drop the file into public/Projects/<slug>/
     2. Add one `asset(...)` entry to that project's `media` list below.
   Placeholders disappear automatically once a list has real items.

   asset(path, alt, width, height, options)
     path    — relative to public/Projects/
     width/height — the image's real pixel size (prevents layout shift)
     options.frame:
       'mockup'  → image already includes a device (render as-is)
       'browser' → raw desktop screenshot, wrapped in a browser frame
       'phone'   → raw mobile screenshot, wrapped in a phone frame
       'none'    → plain image (posters, logos, diagrams)
     options.category → gallery filter id (visual-design only)
     options.type     → 'image' (default) | 'video'
     options.poster   → poster image path for videos
================================================================== */

export const ASSET_BASE = '/Projects'

export function asset(path, alt, width, height, options = {}) {
  const { poster, ...rest } = options
  return {
    src: `${ASSET_BASE}/${path}`,
    alt,
    width,
    height,
    frame: 'none',
    type: 'image',
    ...rest,
    ...(poster ? { poster: `${ASSET_BASE}/${poster}` } : {}),
  }
}

/* Aspect ratios used for placeholders and frames, by kind of screen */
export const KIND_ASPECT = {
  desktop: 16 / 10,
  mobile: 9 / 19.5,
  poster: 4 / 5,
  square: 1,
  wide: 16 / 9,
  diagram: 16 / 9,
}

export const projects = [
  {
    slug: 'employee-management',
    number: '01',
    title: 'Employee Management System',
    shortTitle: 'EMS',
    categories: ['UI/UX Design', 'Dashboard', 'Mobile Application'],
    overview:
      'A user-centered employee management system designed to simplify workforce management through an organized dashboard and mobile experience.',
    contributions: [
      'Dashboard UI design',
      'Mobile application UI design',
      'User flows',
      'Information architecture',
      'Low-fidelity wireframes',
      'Design system',
      'High-fidelity UI screens',
    ],
    tag: 'Primary case study',
    spread: 'feature',
    caseType: 'ux',
    // Write 2–3 sentences in your own words (problem, audience).
    // The "Context" section appears automatically once this is set.
    context: null,
    media: {
      desktop: [
        asset(
          'employee-management/employee-dashboard.png',
          'EMS web dashboard showing employee totals, attendance, pending leave requests, upcoming birthdays and salary trend charts, displayed on a laptop.',
          2910,
          1725,
          { frame: 'mockup' },
        ),
      ],
      mobile: [
        asset(
          'employee-management/employee-mobile-app.png',
          'EMS mobile app home screen with today’s attendance status, check-out button, quick actions for attendance, notifications, salary and leave, and a monthly attendance chart.',
          1950,
          3963,
          { frame: 'mockup' },
        ),
      ],
      userFlows: [],
      informationArchitecture: [],
      wireframes: [],
      designSystem: [],
    },
    sections: [
      { id: 'user-flows', title: 'User flows', media: 'userFlows', kind: 'diagram' },
      {
        id: 'information-architecture',
        title: 'Information architecture',
        media: 'informationArchitecture',
        kind: 'diagram',
      },
      {
        id: 'wireframes',
        title: 'Low-fidelity wireframes',
        media: 'wireframes',
        kind: 'desktop',
        placeholders: 2,
        columns: 2,
      },
      { id: 'design-system', title: 'Design system', media: 'designSystem', kind: 'wide' },
      { id: 'dashboard', title: 'Dashboard', media: 'desktop', kind: 'desktop' },
      {
        id: 'mobile-app',
        title: 'Mobile application',
        media: 'mobile',
        kind: 'mobile',
        placeholders: 3,
        columns: 3,
      },
    ],
  },
  {
    slug: 'pinnacle',
    number: '02',
    title: 'Pinnacle Smart Water Meter',
    shortTitle: 'Pinnacle',
    categories: ['Website Design', 'Responsive Design', 'React Development'],
    overview:
      'A professional website experience for a smart water metering solution, presenting product information, technical capabilities, and industry applications.',
    contributions: [
      'Website layout and UI design',
      'Responsive website development',
      'Product presentation',
      'Industry-specific pages',
      'Website interactions and animations',
      'React implementation',
    ],
    tag: 'Website · React',
    spread: 'browser',
    caseType: 'ux',
    context: null,
    media: {
      desktop: [
        asset(
          'pinnacle/pinnacle-homepage.jpeg',
          'Pinnacle Smart Meters website homepage hero with the headline “Every drop. Measured smarter.”, product call-to-action buttons and a blue ultrasonic water meter.',
          1342,
          751,
          { frame: 'browser', url: 'pinnacle — home' },
        ),
      ],
      pages: [],
      mobile: [],
    },
    sections: [
      { id: 'homepage', title: 'Homepage', media: 'desktop', kind: 'desktop' },
      {
        id: 'industry-pages',
        title: 'Industry & product pages',
        media: 'pages',
        kind: 'desktop',
        placeholders: 2,
        columns: 2,
      },
      {
        id: 'responsive',
        title: 'Responsive layouts',
        media: 'mobile',
        kind: 'mobile',
        placeholders: 3,
        columns: 3,
      },
    ],
  },
  {
    slug: 'bizcom',
    number: '03',
    title: 'Bizcom',
    shortTitle: 'Bizcom',
    categories: ['SaaS Website', 'UI Design', 'React Development'],
    overview:
      'A modern SaaS website experience designed to present a business communication platform through clear content, structured sections, and engaging visual presentation.',
    contributions: [
      'Website UI design',
      'Landing page development',
      'Responsive layouts',
      'Component-based React development',
      'Animations and interactions',
      'Contact form integration',
    ],
    tag: 'SaaS · React',
    spread: 'trio',
    caseType: 'ux',
    context: null,
    media: {
      desktop: [],
      mobile: [],
      sections: [],
    },
    sections: [
      { id: 'landing-page', title: 'Landing page', media: 'desktop', kind: 'desktop' },
      {
        id: 'page-sections',
        title: 'Page sections & components',
        media: 'sections',
        kind: 'desktop',
        placeholders: 2,
        columns: 2,
      },
      {
        id: 'responsive',
        title: 'Responsive layouts',
        media: 'mobile',
        kind: 'mobile',
        placeholders: 3,
        columns: 3,
      },
    ],
  },
  {
    slug: 'visual-design',
    number: '04',
    title: 'Graphic & Visual Design Collection',
    shortTitle: 'Visual Collection',
    categories: ['Graphic Design', 'Branding', 'Visual Communication'],
    overview:
      'A curated collection of creative visual design work demonstrating visual consistency, creativity, and communication across business and marketing materials.',
    contributions: [
      'Promotional posters',
      'Marketing creatives',
      'Logo designs',
      'Business presentations',
      'Product promotional videos',
      'Visual content creation',
    ],
    tag: 'Gallery',
    spread: 'collage',
    caseType: 'gallery',
    context: null,
    galleryFilters: [
      { id: 'posters', label: 'Posters', kind: 'poster' },
      { id: 'marketing', label: 'Marketing', kind: 'square' },
      { id: 'logos', label: 'Logos', kind: 'square' },
      { id: 'presentations', label: 'Presentations', kind: 'wide' },
      { id: 'videos', label: 'Videos', kind: 'wide' },
    ],
    media: {
      // e.g. asset('visual-design/posters/launch-poster.webp', 'Alt text', 1600, 2000, { category: 'posters' })
      // e.g. asset('visual-design/videos/promo.mp4', 'Alt text', 1920, 1080, { category: 'videos', type: 'video', poster: 'visual-design/videos/promo.webp' })
      gallery: [],
    },
    sections: [],
  },
]

export function getProject(slug) {
  return projects.find((p) => p.slug === slug)
}

export function getNextProject(slug) {
  const i = projects.findIndex((p) => p.slug === slug)
  return projects[(i + 1) % projects.length]
}

/** First image of a media list, or undefined (→ placeholder). */
export function getMedia(slug, key, index = 0) {
  return getProject(slug)?.media?.[key]?.[index]
}

/** The image that represents a project (cards, next-project, case hero). */
export function getCover(project) {
  return project.media.desktop?.[0] ?? project.media.gallery?.[0]
}
