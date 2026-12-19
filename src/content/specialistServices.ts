import { specialisms } from './specialisms'
import { services, type Service } from './services'

const details: Record<
  string,
  Pick<
    Service,
    'intro' | 'question' | 'outcomes' | 'work' | 'proof' | 'approach' | 'example' | 'project'
  >
> = {
  'laravel-consultant': {
    intro:
      'I help UK teams upgrade Laravel applications and fix problems in live systems. If bookings slow down or a release keeps slipping, I can review the code, agree priorities with your team and implement the first fix.',
    question: 'Can you upgrade without interrupting live bookings?',
    outcomes: [
      'A list of dependencies and custom code likely to block the upgrade',
      'Tests for the transactions your customers rely on',
      'A release sequence with checks and a rollback plan for each step',
    ],
    work: [
      'Review PHP and Laravel versions, packages and deployment scripts',
      'Trace slow requests, database queries and background jobs',
      'Add tests around existing behaviour before changing it',
      'Pair with developers on the first upgrade or repair',
    ],
    proof: 'What does a Laravel code review cover?',
    approach:
      'I start with a transaction that matters to the business and follow it from the request through the database, queues and external APIs. The review explains where that transaction can fail, how to reproduce the failure and what I would fix first.',
    example:
      'At Barons Eden, now Hiddenwell, I was one of two developers on a greenfield booking platform. We built the booking logic and custom CRUD tools in Laravel and integrated the ResortSuite API. I also worked on the decoupled Vue frontend where guests searched for availability and booked their visits.',
    project: {
      url: '/projects/hiddenwell-barons-eden',
      label: 'See the Laravel spa booking platform',
    },
  },
  'technical-partner': {
    intro:
      'I work with businesses that need regular development help across several connected systems. You have one person to call who understands why the systems work the way they do and can make changes directly.',
    question: 'Who owns the gaps between your suppliers?',
    outcomes: [
      'A single list of priorities agreed with your team',
      'A clear owner for issues that cross supplier boundaries',
      'A record of releases, decisions and outstanding risks',
    ],
    work: [
      'Map the website, CMS, connected systems and support contacts',
      'Agree which requests are urgent and how to raise them',
      'Plan and deliver fixes and improvements in agreed time blocks',
      'Review what shipped and decide what to tackle next',
    ],
    proof: 'How does a technical retainer work?',
    approach:
      'We agree a level of availability, the systems I will cover and how we will prioritise requests. I reserve time for that work. If a larger project appears, we decide whether it can replace planned work or needs a separate estimate.',
    example:
      'For example, if a voucher purchase stops appearing in a guest’s account, I can trace the order across the website, payment provider and CRM, involve the relevant supplier and document the fix. If you only need routine WordPress updates, a care plan may be enough.',
  },
  'agency-development-support': {
    intro:
      'I join agency teams when a pitch needs a technical estimate, a design needs a build plan or an integration threatens the launch date. I can work with your developers or take responsibility for an agreed part of delivery.',
    question: 'What needs to be settled before you quote?',
    outcomes: [
      'A scope your account team can explain to the client',
      'A clear split between design, development and supplier responsibilities',
      'A handover that lets your team support the site after launch',
    ],
    work: [
      'Check designs against CMS and accessibility requirements',
      'Confirm third-party API access and identify missing dependencies',
      'Build templates, reusable components and integrations',
      'Review pull requests and document publishing and deployment',
    ],
    proof: 'Can you work behind the scenes?',
    approach:
      'Yes. We agree who speaks to the client, where decisions are recorded and who signs off each stage. I can work through your project lead or join technical workshops directly when the client needs an answer.',
    example:
      'While working agency-side at Journey, I developed the WordPress website for PoB Hotels. The build had to support a growing collection of independent hotels and give the editorial team room to publish campaigns.',
    project: { url: '/projects/pride-of-brittan-hotels', label: 'Explore the PoB Hotels project' },
  },
  'fractional-technical-director': {
    intro:
      'I provide part-time technical direction for leadership teams that need someone to evaluate proposals, challenge estimates and keep suppliers working towards the same business priorities.',
    question: 'What are you committing to when you approve a rebuild?',
    outcomes: [
      'Comparable options with delivery costs, dependencies and risks explained',
      'A decision record that shows who owns each commitment',
      'A roadmap linked to business priorities and budget reviews',
    ],
    work: [
      'Review supplier proposals, contracts and delivery assumptions with your team',
      'Compare improving the current system with replacing it',
      'Set acceptance criteria and review progress against them',
      'Brief leadership on decisions, risks and trade-offs',
    ],
    proof: 'When is a fractional director a good fit?',
    approach:
      'If you need a second opinion on one quote, a one-off review may be enough. A fractional technical director stays involved as suppliers deliver the work. We agree which decisions I can take, which need your approval and when we’ll review progress.',
    example:
      'Consider two quotes for a booking platform. One includes migrating vouchers, staff training and parallel running. The other covers only the new checkout. I would bring both proposals onto the same footing before asking you to choose.',
  },
  'statamic-developer': {
    intro:
      'If publishing a new offer means editing six pages, your CMS is making the team do the same job six times. I build Statamic websites around the information your editors manage and the places it needs to appear.',
    question: 'What should an editor be able to change in one place?',
    outcomes: [
      'One entry for each location, product or offer, wherever it appears',
      'Page layouts that editors can rearrange within your design system',
      'A migration plan that accounts for existing URLs, images and downloads',
    ],
    work: [
      'Review a real publishing task with your editors',
      'Build a sample collection, its fields and the templates that use it',
      'Import existing content and check internal links and redirects',
      'Connect Laravel services and test the publishing workflow with your team',
    ],
    proof: 'Try a real page before migrating the whole site.',
    approach:
      'Take a hotel group with three properties. Each spa package needs a price, valid dates and a booking link. In Statamic I can link the package to the properties that sell it, so the same entry can appear on the spa page, the offers listing and the right hotel pages.',
    example:
      'This site uses Statamic too. I write each Insight in the control panel. A scheduled check picks up published changes, builds the article and updates the sitemap. The existing site stays live while the new pages are tested.',
    project: { url: '/insights', label: 'See the articles published through Statamic' },
  },
  'website-rescue': {
    intro:
      'An agency has handed over the files, a key developer has left or the last release broke enquiries. I help you establish what is running, regain control of deployments and fix the problem costing you the most.',
    question: 'Can your team safely release a fix and roll it back?',
    outcomes: [
      'A record of who controls hosting, domains, code and third-party services',
      'A prioritised fault list tied to the customer journeys affected',
      'Release and recovery instructions your next developer can follow',
    ],
    work: [
      'Compare the live site with the source repository',
      'Check backups and test restoration in an isolated environment',
      'Reproduce the fault and verify the repair on a staging site',
      'Plan the release, rollback and post-release checks',
    ],
    proof: 'A successful form submission can still lose an enquiry.',
    approach:
      'If a contact form shows a thank-you message but sales receives nothing, I follow a test enquiry through the site, email provider and CRM. That identifies where the record disappears and whether earlier enquiries can be recovered.',
    example:
      'To start, tell me what changed, when the fault appeared and which pages are affected. A screenshot with personal information removed is useful. Please leave passwords and customer records out of the enquiry.',
  },
  'api-integration-consultant': {
    intro:
      'I connect the systems behind your business so staff can stop copying records between them. Before writing code, I work with the people who correct mismatched records to understand which system they trust and why.',
    question: 'Which system gets the final say when records disagree?',
    outcomes: [
      'A source of truth for each field shared between platforms',
      'A way to identify missing or duplicate records before reporting deadlines',
      'A recovery process staff can follow when a supplier goes offline',
    ],
    work: [
      'Map identifiers, field formats and update rules across APIs',
      'Check supplier access, rate limits and test environments',
      'Implement webhooks or scheduled imports with duplicate protection',
      'Build reconciliation reports and alerts for failed updates',
    ],
    proof: 'Test what happens when the same update arrives twice.',
    approach:
      'Suppose a CRM sends an order to a finance platform. The platform creates an invoice, but the response times out. Retrying blindly could create another invoice. I use a stable order reference to check what was recorded before deciding whether to retry.',
    example:
      'A similar issue comes up when a customer moves an appointment. The calendar needs to update the existing event and release the old slot. Choom Scheduling is an example of my work connecting availability, bookings and calendars.',
    project: {
      url: '/projects/choom-scheduling',
      label: 'See the Choom Scheduling calendar integration',
    },
  },
}

export function specialistService(slug: string): Service | undefined {
  const page = specialisms.find((item) => item.slug === slug)
  if (!page) return
  const parent = services.find((item) => item.slug === page.parent)!
  return {
    ...parent,
    project: undefined,
    ...page,
    ...details[slug],
    searchTitle: page.title,
    shortTitle: parent.shortTitle,
  }
}
