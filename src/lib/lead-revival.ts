/**
 * Content for the /lead-revival landing page.
 *
 * Copy rules (business + compliance):
 *  - No guaranteed appointments, conversion rates, or revenue figures.
 *  - No claims of specific CRM integrations — everything integration-related
 *    is "configurable" / "subject to implementation".
 *  - Outreach is always described as consent-aware, suppression-aware and
 *    human-overseen.
 */

export const leadRevival = {
  path: '/lead-revival',
  service: 'Lead Revival System',
  // Existing, repo-configured booking link (site.strategyCallUrl) is used for
  // the "Book a Strategy Call" CTA; the on-page form is the fallback path.
  formAnchor: '#strategy-call',
} as const;

export const navAnchors = [
  { label: 'The Problem', href: '#problem' },
  { label: 'The System', href: '#solution' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Who It’s For', href: '#who' },
  { label: 'FAQ', href: '#faq' },
] as const;

export const problemScenarios = [
  {
    title: 'Asked about buying six months ago',
    body: 'They filled out a form, got a call or two, and the conversation quietly ended. Their timeline may look very different today.',
  },
  {
    title: 'Wanted to sell, never followed through',
    body: 'The listing conversation stalled. Life moved on, then moved again — a job change, a new baby, an equity shift.',
  },
  {
    title: 'Stopped responding after the first conversation',
    body: 'Silence rarely means no. It often means “not yet,” “bad week,” or “I lost your number.”',
  },
  {
    title: 'Interested, but not ready at the time',
    body: 'Rates, savings, school year, lease end. The reason they waited may be the reason they’re ready now.',
  },
  {
    title: 'Never contacted again',
    body: 'The lead came in during a busy month and simply never made it into a follow-up rhythm.',
  },
] as const;

export const capabilities = [
  {
    key: 'revival',
    title: 'Database Revival',
    body: 'Organize and review your existing contacts to identify who may be worth re-engaging — and who should be left alone.',
    points: ['Segment by last activity and intent signals', 'Flag contacts that should be suppressed', 'Prioritize where to start'],
  },
  {
    key: 'outreach',
    title: 'AI-Powered Outreach',
    body: 'Help start personalized, human-sounding conversations with dormant leads, using messaging you approve and channels you’re permitted to use.',
    points: ['Agent-approved message templates', 'Consent-aware channel selection', 'Natural, low-pressure tone'],
  },
  {
    key: 'followup',
    title: 'Automated Follow-Up',
    body: 'Consistent follow-up sequences so interested prospects don’t slip away after one message.',
    points: ['Timed, respectful cadences', 'Pauses when someone replies', 'Stops when someone opts out'],
  },
  {
    key: 'qualify',
    title: 'Lead Qualification & Appointment Setting',
    body: 'Identify interested prospects, capture their responses, and route qualified opportunities to you for appointment scheduling.',
    points: ['Replies captured and organized', 'Interested leads routed to you', 'Hand-off for scheduling'],
  },
] as const;

export const steps = [
  {
    n: 1,
    title: 'Connect Your Database',
    short: 'Connect',
    body: 'Review your existing CRM and contact database together — what you have, how it’s organized, and what permissions are on file.',
    detail: ['Review CRM and contact exports', 'Confirm available channels and consent status', 'Identify what’s configurable in your setup'],
  },
  {
    n: 2,
    title: 'Identify Opportunities',
    short: 'Identify',
    body: 'Organize contacts and identify leads that look suitable for re-engagement, while setting aside anyone who shouldn’t be contacted.',
    detail: ['Segment by age, source and past activity', 'Apply your suppression and Do Not Contact lists', 'Choose a starting group'],
  },
  {
    n: 3,
    title: 'Restart Conversations',
    short: 'Restart',
    body: 'Use AI-assisted outreach and automated follow-up to reconnect with prospects, using messaging you’ve approved.',
    detail: ['Approved, personalized first messages', 'Follow-up that pauses when someone replies', 'Opt-out requests processed promptly'],
  },
  {
    n: 4,
    title: 'Capture Opportunities',
    short: 'Capture',
    body: 'Route interested leads to you and help move them toward appointments, with a person in the loop for anything that needs judgment.',
    detail: ['Interested replies surfaced to the agent', 'Human takeover for sensitive conversations', 'Appointment scheduling hand-off'],
  },
] as const;

export const whyItems = [
  { title: 'AI-powered workflows', body: 'Repeatable processes that handle the routine work of re-engaging contacts.' },
  { title: 'Consistent lead follow-up', body: 'A system that keeps showing up, so follow-up doesn’t depend on a busy week.' },
  { title: 'Personalized communication', body: 'Messaging shaped around the lead’s history with you, not a generic blast.' },
  { title: 'CRM integration capabilities', body: 'Designed to work alongside your CRM. Specific integrations are configurable and confirmed during implementation.' },
  { title: 'Reduced manual prospecting', body: 'Less time sorting through old records and writing the same follow-up again.' },
  { title: 'Visibility into dormant opportunities', body: 'A clearer picture of who is sitting in your database and where to focus first.' },
  { title: 'Scalable for agents and teams', body: 'A process that can be configured for a solo agent or extended across a team.' },
] as const;

export const comparison = {
  traditional: ['Buy more leads.', 'Manually chase prospects.', 'Forget old contacts.', 'Spend hours on repetitive follow-ups.'],
  revival: ['Revisit your existing database.', 'Prioritize re-engagement opportunities.', 'Automate appropriate follow-ups.', 'Focus your time on interested prospects.'],
} as const;

export const audiences = [
  {
    title: 'Individual Real Estate Agents',
    body: 'You don’t have an ISA and you don’t have hours to comb through old contacts. A systematic approach helps you revisit the people who already know your name — without adding another job to your week.',
    bullets: ['Revisit past inquiries and open-house guests', 'Consistent follow-up without the manual grind', 'Spend your time on conversations that matter'],
  },
  {
    title: 'Real Estate Teams',
    body: 'Team databases grow faster than a team can work them. Systematic reactivation gives your ISA or lead manager leverage, and gives agents a clearer view of which contacts are worth a call.',
    bullets: ['Support (or supplement) ISA capacity', 'Shared process for revisiting dormant leads', 'Route interested contacts to the right agent'],
  },
  {
    title: 'Brokerages',
    body: 'Across a brokerage, leads age out of agent follow-up every day. A structured reactivation process helps protect the lead spend you’ve already made while keeping consent and suppression practices consistent.',
    bullets: ['Consistent, policy-aware process', 'Visibility into dormant database value', 'Scalable across agents and offices'],
  },
] as const;

export const responsible = [
  {
    title: 'Do Not Contact is respected',
    body: 'Anyone who has asked not to be contacted is excluded, and opt-out requests are processed promptly.',
  },
  {
    title: 'Consent and regulations',
    body: 'Outreach is planned around the consent you hold and the rules that apply to each channel (for example TCPA, CAN-SPAM and state requirements). Not every contact can be contacted on every channel.',
  },
  {
    title: 'Suppression lists',
    body: 'Your suppression and DNC lists are applied before any outreach is planned, and kept in place as the database changes.',
  },
  {
    title: 'Personal information',
    body: 'Contact data is handled only as needed to deliver the service, as described in our Privacy Policy.',
  },
  {
    title: 'Human oversight',
    body: 'You approve messaging, and sensitive or unclear conversations are escalated to a person rather than left to automation.',
  },
] as const;

export const faqs = [
  {
    q: 'What is lead revival?',
    a: 'Lead revival (sometimes called database reactivation) is the process of systematically reconnecting with contacts who have gone quiet — old inquiries, past prospects, stalled conversations — to see who may be ready to talk again. HeyPearl’s Lead Revival System uses AI-assisted outreach and automated follow-up to make that process consistent.',
  },
  {
    q: 'Do I need an existing CRM?',
    a: 'Not necessarily. A CRM is the most common place for a contact database to live, but a spreadsheet or export can be a starting point. During your strategy call we’ll look at what you have and what would need to be set up.',
  },
  {
    q: 'Can you work with my existing database?',
    a: 'That is the idea — the system is built around the contacts you already own. How your data is connected depends on your CRM and setup, and specific integrations are confirmed during implementation rather than assumed up front.',
  },
  {
    q: 'Does AI contact leads automatically?',
    a: 'Only within boundaries. Outreach uses messaging you approve, respects consent and channel rules, excludes anyone on your suppression or Do Not Contact lists, and escalates sensitive conversations to a person. We don’t contact every person in a database without regard to consent or applicable regulations.',
  },
  {
    q: 'Can the system help book appointments?',
    a: 'Yes, it’s designed to help. When a contact shows interest, their response is captured and routed to you so you can move them toward an appointment. Scheduling hand-off is configured during setup, and we don’t guarantee any number of appointments.',
  },
  {
    q: 'How does the system handle people who don’t want to be contacted?',
    a: 'Opt-out requests (such as replying STOP or asking to be removed) are processed promptly, those contacts are suppressed from further outreach, and your existing Do Not Contact and suppression lists are applied before outreach begins.',
  },
  {
    q: 'Is this suitable for individual agents and large teams?',
    a: 'Both. The approach works for a solo agent with a few thousand contacts and can be configured for teams and brokerages with larger or more complex databases. Scope and process are shaped to your size and setup.',
  },
  {
    q: 'What will I need to provide?',
    a: 'Typically an export of your contacts, a note on where those leads came from, any opt-out or Do Not Contact lists you already keep, approval of the messages we draft, and a named person who will answer interested replies. We\u2019ll confirm the exact list on your strategy call.',
  },
  {
    q: 'How long until I see replies?',
    a: 'It depends on your database, how your sending channels are set up and registered, and how quickly messages are approved. We won\u2019t promise a timeline or results before we\u2019ve looked at your data. Starting with a small group lets us check quality and responses before widening.',
  },
  {
    q: 'How do I get started?',
    a: 'Book a strategy call or send the short form below. We’ll talk through your database, your CRM, your goals and your consent practices, and tell you honestly whether Lead Revival is a good fit.',
  },
] as const;

export const databaseSizes = [
  'Under 500 contacts',
  '500 – 2,000',
  '2,000 – 5,000',
  '5,000 – 10,000',
  '10,000+',
  'Not sure yet',
] as const;

export const crmSuggestions = [
  'Follow Up Boss',
  'kvCORE / BoldTrail',
  'Lofty (Chime)',
  'Sierra Interactive',
  'Real Geeks',
  'LionDesk',
  'HubSpot',
  'GoHighLevel',
  'Spreadsheet only',
  'None',
] as const;

export const whatYouGet = [
  {
    title: 'A database audit',
    body: 'A clear picture of your contacts: who may be eligible to re-engage, by which channel, who should be excluded, and where the data needs cleaning.',
  },
  {
    title: 'An approved outreach plan',
    body: 'Messages written for each kind of past contact. Nothing goes out until you approve it.',
  },
  {
    title: 'Replies understood and routed',
    body: 'Responses are read, sorted by interest, and the people who raise their hand reach you with a short summary of the conversation.',
  },
  {
    title: 'Reporting you can trust',
    body: 'Actual activity \u2014 messages sent, replies, opt-outs, opportunities \u2014 clearly separated from estimates.',
  },
] as const;

export const whatWeNeed = [
  'An export of your contacts (a spreadsheet or CRM export is fine)',
  'Where your leads came from, and any consent records you keep',
  'Your existing opt-out or Do Not Contact lists',
  'Your approval of the messages before they are used',
  'A named person who will respond to interested replies promptly',
] as const;

export const differentiators = [
  {
    title: 'Compared with hiring an ISA',
    points: [
      'Follow-up doesn\u2019t depend on one person\u2019s calendar or availability.',
      'Every message, reply and outcome is recorded.',
      'A person is still needed for real conversations and appointments \u2014 this gives your ISA, or you, warm replies instead of a cold list.',
    ],
  },
  {
    title: 'Compared with a typical drip campaign',
    points: [
      'Starts with an audit of who can actually be contacted, not a blast to a tag.',
      'Different messages for different kinds of past contacts.',
      'Replies are read and routed, with human review for anything sensitive.',
    ],
  },
] as const;

export const aiAndPeople = {
  ai: ['Draft messages from templates you approve', 'Sort replies by interest', 'Summarize conversations for hand-off', 'Keep follow-up consistent'],
  people: ['Decide who may be contacted and how', 'Approve every message', 'Handle real conversations and appointments', 'Review anything sensitive or unclear'],
} as const;
