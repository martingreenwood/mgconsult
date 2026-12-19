function serviceImage(name: string, imageAlt: string) {
  const base = '/images/service-concepts/' + name
  const image = base + '-1200.webp'
  return { image, imageAlt, imageSrcset: base + '-600.webp 600w, ' + image + ' 1200w' }
}

export type Service = {
  slug: string
  title: string
  shortTitle: string
  summary: string
  image: string
  imageSrcset: string
  imageAlt: string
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
    ...serviceImage('plan', 'Project plan concept showing discovery, build and launch on a timeline'),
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
    ...serviceImage('cms', 'CMS concept showing an editor publishing a hotel offer across two properties'),
    searchTitle: 'Hotel Website Development & CMS',
    question: 'Can guests find the right room, offer or spa day?',
    summary:
      'I build hotel and hospitality websites with clear booking routes and a CMS your team can use to update rooms, menus and offers.',
    intro:
      'I build hospitality websites for hotels, resorts and spas. Guests can compare rooms and check availability from the offer they’re reading. Your team can change menus, prices and seasonal packages in the CMS without waiting for a developer.',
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
    ...serviceImage('health', 'Site monitoring concept showing uptime, backup and SSL checks'),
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
    ...serviceImage('booking', 'Booking dashboard concept showing availability, payment and confirmation'),
    searchTitle: 'Hotel & Spa Booking System Integration',
    question: 'What happens if a payment succeeds but the booking fails?',
    summary:
      'Connect your hotel or spa website to an existing booking engine. I check availability, payments and confirmations, including ResortSuite integrations.',
    intro:
      'I connect hotel, spa and venue websites to existing booking systems. Sometimes a link that carries dates and guest numbers is enough. If guests need to check live availability or prices on your site, I check what your provider’s API supports.',
    tags: ['APIs', 'Automation', 'Reporting'],
    outcomes: [
      'A record of which dates, guest details and rate codes the booking engine accepts',
      'A way for staff to match a payment to its reservation before retrying',
      'Separate counts for booking clicks and confirmed stays where the provider shares confirmation data',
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
      'At Barons Eden, now Hiddenwell, we kept ResortSuite and rebuilt the online booking system from scratch. I worked on both sides of the integration in a two-person team. The new Laravel application used the ResortSuite API, and guests booked through a separate Vue frontend.',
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
