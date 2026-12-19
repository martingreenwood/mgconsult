import type { Enquiry } from './enquiries'

export const pobPath = '/projects/pride-of-brittan-hotels'

export function recentProjectCards<T extends { url: string }>(projects: T[]) {
  return projects.filter(project => !project.url.endsWith(pobPath)).slice(0, 6)
}

type Focus = Extract<Enquiry, 'website' | 'booking' | 'integration' | 'advice'>

export const projectServices = {
  website: {
    href: '/service/websites-and-cms',
    label: 'Website and CMS development',
    prompt: 'Planning a new website?',
  },
  booking: {
    href: '/service/systems-and-integrations',
    label: 'Booking systems and integrations',
    prompt: 'Where could booking be easier for your customers?',
  },
  integration: {
    href: '/api-integration-consultant',
    label: 'API integration consultancy',
    prompt: 'Which systems do you need to connect?',
  },
  advice: {
    href: '/service/digital-consultancy',
    label: 'Digital consultancy',
    prompt: 'Have a workflow you want to improve?',
  },
}

// Editorial highlights from the published portfolio. Keep agency results attributed.
export const caseStudies: Record<string, { focus: Focus; highlight: string }> = {
  'coat-calendar-helper': {
    focus: 'advice',
    highlight:
      'I built a Chrome extension that inserts a meeting template inside Google Calendar. Automated browser tests check that it respects custom wording and avoids duplicate entries.',
  },
  'choom-invoicing': {
    focus: 'integration',
    highlight:
      'Teams can follow an estimate through to an invoice and record online or offline payments. Each business has its own workspace, users and document history.',
  },
  'choom-scheduling': {
    focus: 'booking',
    highlight:
      'A team can set its usual weekly hours, override them for a specific date and connect external calendars. Those rules determine which appointments a customer can book.',
  },
  'pride-of-brittan-hotels': {
    focus: 'website',
    highlight:
      'At Journey, I developed a WordPress site that lets guests compare independent hotels in one place. Each hotel keeps its own booking system and takes reservations directly.',
  },
  'luxury-lodges': {
    focus: 'website',
    highlight:
      'I helped turn the agency’s design into a WordPress property site where prospective owners can explore holiday homes across six UK resorts.',
  },
  'michels-and-taylor': {
    focus: 'website',
    highlight:
      'Hotel owners and investors can follow separate routes to management and advisory services, with relevant brands and team experience alongside each discipline.',
  },
  'middle-eight': {
    focus: 'booking',
    highlight:
      'A visitor looking for a restaurant table, live event or gift can reach the right booking service directly from the page that caught their interest.',
  },
  'seaham-hall': {
    focus: 'booking',
    highlight:
      'I helped build the WordPress site agency-side. A central booking journey directs guests to stays, dining and spa reservations while editors reuse components across the resort.',
  },
  'villa-resorts': {
    focus: 'booking',
    highlight:
      'Guests choose a resort, travel dates and party size in one place before checking availability across the collection.',
  },
  'welcome-break': {
    focus: 'website',
    highlight:
      'Across a network of more than 60 service areas, drivers can check which facilities, hotels and food outlets are available at each stop. Visitors can also adjust contrast, text size and link visibility.',
  },
  'calcot-collection': {
    focus: 'website',
    highlight:
      'One mailing list serves three hotels. Guests choose which properties they want to hear from when they sign up.',
  },
  'ellenborough-park': {
    focus: 'booking',
    highlight:
      'One booking interface routes guests to rooms, restaurant tables, afternoon tea and spa experiences, with a separate path for meeting enquiries.',
  },
  'hiddenwell-barons-eden': {
    focus: 'booking',
    highlight:
      'As one of two developers at Barons Eden, I built a new spa booking system from the ground up. We used Laravel for booking logic and custom tools to create, view, edit and delete records. Laravel connected to the ResortSuite API, while guests booked through a separate Vue frontend.',
  },
  beaverbrook: {
    focus: 'integration',
    highlight:
      'Room bookings go to SynXis, spa visits to SpaBooker and gift purchases to WeAreGifted. Guests choose the experience and the website takes them to the right provider.',
  },
  'rbh-management': {
    focus: 'website',
    highlight:
      'The site received a Highly Commended distinction for Best Website at the 2023 Hotel Marketing Association Awards for its creative approach to communicating the RBH brand.',
  },
  'the-elms-hotel': {
    focus: 'integration',
    highlight:
      'The Elms Hotel project combined a WordPress website with API integration. If you are planning a similar connection, tell me which hotel systems you already use.',
  },
  'visit-kendal': {
    focus: 'website',
    highlight:
      'Visitors can plan a trip using one directory of local businesses and events. The same platform gives independent businesses and organisers a place to reach those visitors.',
  },
}
