import consultancyImage from '@/assets/img/digital.webp'
import hostingImage from '@/assets/img/data-dashboards.webp'
import integrationsImage from '@/assets/img/api-integration-card.webp'
import websitesImage from '@/assets/img/web-app-development.webp'

export type Service = {
  slug: string
  title: string
  shortTitle: string
  summary: string
  image: string
  imageWidth: number
  imageHeight: number
  intro: string
  tags: string[]
  outcomes: string[]
  work: string[]
  searchTitle: string
  question: string
  proof: string
  approach: string
  example: string
  project?: { url: string; label: string }
  plans?: {
    name: string
    price: string
    summary: string
    includes: string[]
    note?: string
  }[]
}

export const services: Service[] = [
  {
    slug: 'digital-consultancy',
    title: 'Digital consultancy',
    shortTitle: 'Consultancy',
    image: consultancyImage,
    imageWidth: 740,
    imageHeight: 740,
    searchTitle: 'Digital Consultancy & Technical Discovery',
    question: 'Which problem should you tackle first?',
    summary:
      'I help teams assess websites, CMS platforms and connected systems, compare options and turn technical discovery into a practical delivery plan.',
    intro:
      'When a team asks for a new website, the underlying problem might be slow publishing, unreliable booking data or a supplier contract that limits what can change. I work with the people using those systems to find out which problem is costing you most.',
    tags: ['Discovery', 'Roadmaps', 'Technical direction'],
    outcomes: [
      'Clearer priorities for digital investment',
      'Better decisions around platforms, rebuilds and integrations',
      'A practical roadmap that separates urgent fixes from strategic work',
    ],
    work: [
      'Technical discovery and stakeholder workshops',
      'Website, CMS and systems audits',
      'Platform selection and architecture planning',
      'Delivery planning for internal teams or agency partners',
    ],
    proof: 'Start with the change your team keeps putting off.',
    approach:
      'I trace that change through the application, database and connected services. You get a plan that sets out what needs attention now, what can wait and where a small repair could save the cost of a rebuild.',
    example:
      'For a scheduling product, a useful test is whether changing staff availability also updates the slots customers can book. Choom Scheduling brings availability, appointments and calendar integrations together in Laravel.',
    project: { url: '/projects/choom-scheduling', label: 'Explore Choom Scheduling in Laravel' },
  },
  {
    slug: 'websites-and-cms',
    title: 'Websites and CMS',
    shortTitle: 'Websites & CMS',
    image: websitesImage,
    imageWidth: 820,
    imageHeight: 460,
    searchTitle: 'Hotel Website Development & CMS',
    question: 'Can guests find the right room, offer or spa day?',
    summary:
      'I build hotel and hospitality websites with clear booking routes and a CMS your team can use to update rooms, menus and offers.',
    intro:
      'I build websites for hotels, resorts and hospitality groups. Guests need to find the right stay and check availability. Your team needs to publish a seasonal offer or change a menu without waiting for a developer.',
    tags: ['Vue', 'Laravel', 'Statamic'],
    outcomes: [
      'A website that explains the business clearly and feels easier to trust',
      'CMS structures that editors can use without developer hand-holding',
      'A maintainable front-end that can support future campaign and content work',
    ],
    work: [
      'Marketing website builds and redesigns',
      'Statamic, headless CMS and Laravel implementation',
      'Content modelling, page builders and editorial workflows',
      'Performance, accessibility and deployment foundations',
    ],
    proof: 'Give each offer a clear route to booking.',
    approach:
      'I map the steps from a search result to the booking engine. For a spa break, that means making the inclusions, dates and price clear before guests leave the website. I also set up the CMS so editors can reuse those details wherever the offer appears.',
    example:
      'While working agency-side, I developed a custom WordPress website for Seaham Hall. Guests can explore the hotel, restaurant and spa and choose the booking route for each.',
    project: { url: '/projects/seaham-hall', label: 'See the Seaham Hall hotel website project' },
  },
  {
    slug: 'website-hosting-and-care',
    title: 'Website hosting and care',
    shortTitle: 'Hosting & care',
    image: hostingImage,
    imageWidth: 1305,
    imageHeight: 746,
    searchTitle: 'UK WordPress Hosting & Website Care',
    question: 'Who keeps your WordPress website up to date?',
    summary:
      'UK managed hosting from £250 a year includes daily backups and monitoring. WordPress care at £600 a year adds tested updates and fixes.',
    intro:
      'Choose managed hosting if your team already looks after WordPress updates. Choose the care plan if you want me to run the updates, check the site afterwards and fix any problems they cause.',
    tags: ['Hosting', 'Care plans', 'Monitoring'],
    outcomes: [
      'A clear difference between low-cost managed hosting and hands-on website maintenance',
      'A calmer website setup with backups, SSL, monitoring and server management covered',
      'A care option for clients who want updates tested and update-related issues fixed',
    ],
    work: [
      'Managed hosting setup, SSL, backups and server management',
      'Security patching and vulnerability-led plugin attention on the hosting plan',
      'WordPress core, plugin and theme updates on the care plan',
      'Testing, issue fixing, health checks and priority support for care clients',
    ],
    plans: [
      {
        name: 'Managed Hosting',
        price: '£250/year',
        summary:
          'For clients who need reliable UK hosting and essential technical monitoring without routine maintenance work.',
        includes: [
          'UK hosting',
          'SSL certificate',
          'Daily backups',
          'Wordfence monitoring',
          'Security patches',
          'Server management',
          'Uptime monitoring',
        ],
        note: 'Routine plugin updates are not included. Plugin attention is limited to security vulnerabilities, which keeps the package lean.',
      },
      {
        name: 'Website Care Plan',
        price: '£600/year',
        summary:
          'Includes everything in Managed Hosting, plus active maintenance, testing and update-related fixes.',
        includes: [
          'Everything in Managed Hosting',
          'WordPress core updates',
          'Plugin updates',
          'Theme updates',
          'Testing after updates',
          'Fixing issues caused by updates',
          'Monthly health check',
          'Priority support',
          'Small content changes by agreement',
        ],
        note: 'The key difference: if an ACF update breaks a layout, the care plan includes fixing it.',
      },
    ],
    proof: 'Decide who checks the site after an update.',
    approach:
      'Hosting covers the server, daily backups, monitoring and security patches. Your team remains responsible for routine plugin and theme updates.',
    example:
      'With the care plan, I handle those updates too. If a plugin update breaks the layout of a room page, for example, I investigate and fix it as part of the plan.',
  },
  {
    slug: 'systems-and-integrations',
    title: 'Systems and integrations',
    shortTitle: 'Systems',
    image: integrationsImage,
    imageWidth: 1200,
    imageHeight: 840,
    searchTitle: 'Booking System & API Integration',
    question: 'What happens if a payment succeeds but the booking fails?',
    summary:
      'I connect booking engines, payment providers and CRMs through APIs so hotel, spa and venue teams can track reservations and resolve failed bookings.',
    intro:
      'I help hotels, spas and venues connect their websites to booking engines, payment providers and customer records. I start with the steps your team still handles by hand, from checking availability to chasing missing confirmations.',
    tags: ['APIs', 'Automation', 'Reporting'],
    outcomes: [
      'Cleaner handoffs between the tools the business already relies on',
      'Less manual re-keying, checking and workaround-heavy admin',
      'Better visibility into the workflows that affect revenue and service',
    ],
    work: [
      'API integrations and middleware',
      'Booking, availability, payment and entitlement flows',
      'Dashboards, reporting and operational alerts',
      'Internal tools around existing platforms',
    ],
    proof: 'Follow one reservation from enquiry to confirmation.',
    approach:
      'I map which system owns availability, where the payment is recorded and how staff can tell whether a reservation went through. Then I design the checks and alerts staff need to spot a mismatch before they retry a booking.',
    example:
      'At Barons Eden, now Hiddenwell, I worked in a two-person team on a spa booking platform. I built parts of the Laravel backend and Vue interface and connected the new booking journey to the existing ResortSuite system.',
    project: {
      url: '/projects/hiddenwell-barons-eden',
      label: 'Explore the ResortSuite spa booking integration',
    },
  },
]

export const findServiceBySlug = (slug: string | string[] | undefined) => {
  const normalisedSlug = Array.isArray(slug) ? slug[0] : slug
  return services.find((service) => service.slug === normalisedSlug)
}
