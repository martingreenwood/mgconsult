export const enquiryTypes = {
  website: 'Website or CMS',
  booking: 'Booking journey',
  integration: 'Systems integration',
  advice: 'Technical consultancy',
  support: 'Ongoing partnership',
}

export type Enquiry = keyof typeof enquiryTypes

export const enquiryQuestions: Record<Enquiry, string> = {
  website: 'What should visitors be able to do? Share your current site if you have one.',
  booking: 'What are customers trying to book, and where do they get stuck?',
  integration: 'Which systems should share data, and what do you currently copy by hand?',
  advice: 'What decision are you trying to make, and what options are you considering?',
  support: 'What would you like me to look after, and who handles it today?',
}

export const serviceEnquiries: Record<string, { type: Enquiry; prompt: string }> = {
  'laravel-consultant': {
    type: 'advice',
    prompt: 'Which change in your Laravel application worries you most?',
  },
  'technical-partner': {
    type: 'support',
    prompt: 'What would you like someone to take responsibility for?',
  },
  'agency-development-support': { type: 'website', prompt: 'What does your team need to deliver?' },
  'fractional-technical-director': {
    type: 'advice',
    prompt: 'Which technical decision needs a second opinion?',
  },
  'digital-consultancy': { type: 'advice', prompt: 'What decision is holding up your project?' },
  'websites-and-cms': {
    type: 'website',
    prompt: 'What should guests be able to do on your website?',
  },
  'website-hosting-and-care': {
    type: 'support',
    prompt: 'Need someone to look after your website?',
  },
  'systems-and-integrations': {
    type: 'booking',
    prompt: 'Where do customers get stuck when booking?',
  },
  'api-integration-consultant': {
    type: 'integration',
    prompt: 'Which systems need to share data?',
  },
  'statamic-developer': {
    type: 'website',
    prompt: 'Which page is hardest for your team to update?',
  },
  'website-rescue': { type: 'advice', prompt: 'What stopped working on your website?' },
}
