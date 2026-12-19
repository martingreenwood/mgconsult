import type { Enquiry } from './enquiries'

type IndustryDetail = {
  topic: Enquiry
  intro: string
  question: string
  approach: string[]
  services: [string, string][]
  faqs: { question: string; answer: string[] }[]
  prompt: string
}

export const industryDetails: Record<string, IndustryDetail> = {
  '/industries/travel-and-tourism': {
    topic: 'website',
    intro:
      'Visitors often start with a practical question. What’s open on Sunday? Where can I stop with an electric car? I build destination websites that help people find an answer and give local teams a manageable way to keep it accurate.',
    question: 'Who keeps hundreds of listings up to date?',
    approach: [
      'I start with a sample of real listings. A museum might have seasonal opening hours, a café might close for refurbishment and a festival might use six venues. Those differences determine the fields editors need and the filters visitors can trust.',
      'For Visit Kendal, a WordPress directory brings businesses, events and visitor information together. For Welcome Break, the task was helping motorists find the right stop by location and facilities. Both depend on useful, consistent information about places.',
      'I agree who can submit changes, who reviews them and what happens when a listing expires. For visitors, I make sure useful details are available in a list as well as on a map, especially on a phone with a slow connection.',
    ],
    services: [
      ['/service/websites-and-cms', 'Destination website development'],
      ['/api-integration-consultant', 'Connect a listings or events feed'],
    ],
    faqs: [
      {
        question: 'Can local businesses manage their own listings?',
        answer: [
          'Yes. We can give contributors access to their own details and send changes to an editor for approval. A review date helps the team spot information that may be out of date.',
        ],
      },
      {
        question: 'Can we import an existing tourism directory?',
        answer: [
          'I compare the source fields, check for duplicates and run a sample import. We review categories, locations, image permissions and redirects before moving the full directory.',
        ],
      },
      {
        question: 'Do we need an interactive map?',
        answer: [
          'Only if it helps visitors make a decision. A filterable list with distances, opening hours and directions may be enough. Where location matters, I keep the map and list in sync.',
        ],
      },
    ],
    prompt: 'What do visitors struggle to find in your destination?',
  },
  '/industries/hotels-and-hospitality': {
    topic: 'website',
    intro:
      'A guest looking for a family room with a pool may be happy at several of your hotels. I build websites that let them compare properties and take their choice straight into the booking engine.',
    question: 'What happens when a guest switches hotels?',
    approach: [
      'I start with a real stay. Two adults and a child want a weekend away. One hotel has no family rooms left. Can the guest check a nearby property for the same dates without filling everything in again?',
      'I check which dates, occupancy details and rate codes your reservation system accepts. Where a handover is possible, I pass those details through. Where it isn’t, I show guests what they’ll need to confirm before they leave the site.',
      'For the marketing team, I separate shared offers from property details in the CMS. One campaign can cover several hotels while each keeps its own photography, facilities and booking link.',
    ],
    services: [
      ['/service/websites-and-cms', 'Hotel website and CMS development'],
      ['/service/systems-and-integrations', 'Hotel booking engine integration'],
    ],
    faqs: [
      {
        question: 'Can each hotel keep its own identity?',
        answer: [
          'Yes. A shared set of page layouts can support different imagery, typography and editorial content for each hotel. Property teams can manage local pages while the group controls collection-wide offers.',
        ],
      },
      {
        question: 'Do we have to change booking engines?',
        answer: [
          'I start by checking your current engine’s links, supported parameters and API access. At Beaverbrook, for example, accommodation bookings go to SynXis while dining and spa experiences use separate routes.',
        ],
      },
      {
        question: 'How would you measure direct bookings?',
        answer: [
          'I separate clicks into the booking engine from completed reservations. If the provider supports confirmation tracking, we can compare the two. Otherwise I use its reservation reports to check what happened after guests left the website.',
        ],
      },
    ],
    prompt: 'Which part of your guest journey needs work?',
  },
  '/industries/spas-and-wellness': {
    topic: 'booking',
    intro:
      'A spa day might need two treatment slots, lunch and access to the pool. I connect those choices to the reservations system so guests can see what’s available before they pay.',
    question: 'Can two guests book the same spa day together?',
    approach: [
      'A day can have capacity for two guests and only one massage slot left. I map out what the package promises, what can be staggered and which resources must be available at the same time.',
      'With the reservations team, I test what should happen when a slot disappears during checkout or a guest wants to pay with a voucher. The answers determine when to recheck availability and what to show if a booking can’t be completed.',
      'At Barons Eden, now Hiddenwell, we built a new booking system from the ground up while keeping ResortSuite in place. Guests could choose a spa, experience, date and party size in Vue. Behind the scenes, Laravel used the ResortSuite API to retrieve availability and prices.',
    ],
    services: [
      ['/service/systems-and-integrations', 'Spa booking and payment integration'],
      ['/service/digital-consultancy', 'Review an existing booking journey'],
    ],
    faqs: [
      {
        question: 'Can we keep ResortSuite or our existing spa software?',
        answer: [
          'The first step is to check what your supplier makes available for products, prices, capacity and reservations. Sometimes an existing booking link is enough. A custom checkout needs a reliable way to reserve and confirm each item.',
        ],
      },
      {
        question: 'How do gift vouchers fit into checkout?',
        answer: [
          'I check whether the voucher provider supports balance checks, part payment and reversals. We agree what happens to the balance if the reservation fails or a guest cancels.',
        ],
      },
      {
        question: 'What about group bookings?',
        answer: [
          'We can agree a party-size limit for online bookings and route larger groups to your team with their preferred dates, package and numbers. That keeps complex arrangements out of a checkout designed for individuals.',
        ],
      },
    ],
    prompt: 'Which experience is hardest to book online?',
  },
  '/industries/arts-and-culture': {
    topic: 'integration',
    intro:
      'People come to a venue website with different questions. What’s on this weekend? Is there a captioned performance? Where can I sit? I design the route from those questions to the right performance and box office.',
    question: 'Can someone find the right performance before choosing seats?',
    approach: [
      'A production might run for six weeks with one relaxed performance and two captioned evenings. I separate the show description from each performance’s date, access information and ticket link so visitors can filter the programme accurately.',
      'I work with marketing and box office teams to decide which details come from the ticketing system and which belong in the CMS. We test rescheduled performances, cancellations and sold-out dates before launch.',
      'Where the ticketing platform controls the seating plan, I check that the selected performance survives the handover. I also test the return journey for someone who wants to choose another date or contact the box office.',
    ],
    services: [
      ['/service/websites-and-cms', 'Programme websites and CMS development'],
      ['/api-integration-consultant', 'Ticketing and CRM integration'],
    ],
    faqs: [
      {
        question: 'Can a programme update automatically?',
        answer: [
          'If your ticketing platform provides a feed or API, I can use performance IDs to match updates to the correct listings. Editors can keep control of artwork, trailers and programme notes.',
        ],
      },
      {
        question: 'How do you handle access information?',
        answer: [
          'I make venue facilities easy to find and put performance-specific details alongside dates and booking links. I also check keyboard navigation, readable labels and the route to assisted booking.',
        ],
      },
      {
        question: 'Can we keep past events online?',
        answer: [
          'Yes. Past listings can retain reviews, credits and useful programme information. I replace expired ticket links with a clear notice and a route to upcoming events.',
        ],
      },
    ],
    prompt: 'How do audiences get from your programme to tickets?',
  },
}
