/**
 * Sample / demo data.
 *
 * Nothing in this file is official election information. Party names, polling
 * stations, wait times and the default election date are illustrative
 * placeholders so the app can be explored without a live data source. The UI
 * labels every place this data appears with a "Sample data" badge.
 *
 * Official sources for real information (India):
 *  - Voter registration (Form 6) and services: https://voters.eci.gov.in
 *  - Search electoral roll / polling station:  https://electoralsearch.eci.gov.in
 *  - Election Commission of India:              https://eci.gov.in
 */

export const OFFICIAL_LINKS = {
  voterPortal: 'https://voters.eci.gov.in',
  electoralSearch: 'https://electoralsearch.eci.gov.in',
  eci: 'https://eci.gov.in',
  helpline: '1950',
};

/** Default (sample) polling date used until the user sets their own in Profile. */
export function defaultElectionDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 60);
  return d.toISOString().slice(0, 10);
}

// --- Election roadmap -------------------------------------------------------

export interface Milestone {
  id: string;
  stage: string;
  title: string;
  desc: string;
  /** Offset in days relative to polling day (negative = before). */
  startOffset: number;
  endOffset: number;
}

/**
 * Generic phases of an Indian election cycle. The phases are real; the day
 * offsets are a sample schedule, not an official calendar.
 */
export const MILESTONES: Milestone[] = [
  {
    id: 'register',
    stage: 'Registration',
    title: 'Enrol as a voter',
    desc: 'New voters apply with Form 6 on the Voters’ Service Portal or Voter Helpline app. Corrections use Form 8.',
    startOffset: -120,
    endOffset: -45,
  },
  {
    id: 'verify',
    stage: 'Verification',
    title: 'Check your name in the electoral roll',
    desc: 'Search the roll by EPIC number or personal details, and note your part number and polling station.',
    startOffset: -60,
    endOffset: -10,
  },
  {
    id: 'schedule',
    stage: 'Announcement',
    title: 'Schedule announced, Model Code of Conduct in force',
    desc: 'The Election Commission announces the poll schedule; nominations are filed and scrutinised.',
    startOffset: -45,
    endOffset: -20,
  },
  {
    id: 'campaign',
    stage: 'Campaign',
    title: 'Study candidates and manifestos',
    desc: 'Compare platforms, attend meetings and check candidate affidavits. Campaigning stops 48 hours before polling.',
    startOffset: -20,
    endOffset: -2,
  },
  {
    id: 'poll',
    stage: 'Voting Day',
    title: 'Polling day',
    desc: 'Carry your EPIC (or another approved photo ID), find your booth and cast your vote on the EVM. Check the VVPAT slip.',
    startOffset: 0,
    endOffset: 0,
  },
  {
    id: 'count',
    stage: 'Results',
    title: 'Counting and results',
    desc: 'Votes are counted on the announced date and results are published by the Election Commission.',
    startOffset: 3,
    endOffset: 3,
  },
];

// --- Polling stations ------------------------------------------------------

export interface Station {
  id: string;
  name: string;
  address: string;
  /** Offset from the map centre in degrees. */
  dLat: number;
  dLng: number;
  accessible: boolean;
  /** Simulated base wait in minutes. */
  baseWait: number;
}

/** Fallback map centre (New Delhi) when location is unavailable. */
export const DEFAULT_CENTER = { lat: 28.6139, lng: 77.209, label: 'New Delhi (default)' };

export const SAMPLE_STATIONS: Station[] = [
  { id: 's1', name: 'Govt. Sr. Secondary School, Room 2', address: 'Sample Booth #12, Ward 4', dLat: 0.006, dLng: 0.004, accessible: true, baseWait: 12 },
  { id: 's2', name: 'Community Hall, Sector B', address: 'Sample Booth #13, Ward 4', dLat: -0.009, dLng: 0.011, accessible: true, baseWait: 25 },
  { id: 's3', name: 'Public Library Annexe', address: 'Sample Booth #17, Ward 5', dLat: 0.014, dLng: -0.008, accessible: false, baseWait: 8 },
  { id: 's4', name: 'Primary Health Centre Grounds', address: 'Sample Booth #21, Ward 6', dLat: -0.017, dLng: -0.013, accessible: true, baseWait: 18 },
];

// --- Manifestos -------------------------------------------------------------

export const TOPICS = ['Economy', 'Environment', 'Healthcare', 'Education', 'Infrastructure', 'Governance'] as const;
export type Topic = (typeof TOPICS)[number];

export interface Party {
  id: string;
  name: string;
  tag: string;
  accent: string; // tailwind bg class for the side bar
  tagColor: string; // tailwind text + bg classes
  btnColor: string; // gradient classes
  summary: string;
  promises: string[];
  positions: Record<Topic, string>;
}

/** Fictional parties for demonstrating the comparison UI. */
export const PARTIES: Party[] = [
  {
    id: 'forward-green',
    name: 'Forward Green',
    tag: 'Environmentalist',
    accent: 'bg-emerald-400',
    tagColor: 'text-emerald-700 bg-emerald-100/60',
    btnColor: 'from-emerald-500 to-teal-500',
    summary: 'A climate-first platform focused on clean energy, public transport and social welfare.',
    promises: ['100% renewable power for public buildings', 'Universal basic income pilot in 3 districts'],
    positions: {
      Economy: 'Green-jobs programme and a small basic-income pilot funded by a carbon levy.',
      Environment: 'Phase out coal plants near cities; protect wetlands and urban forests.',
      Healthcare: 'Air-quality health clinics in high-pollution wards.',
      Education: 'Climate literacy in school curriculum; solar rooftops on schools.',
      Infrastructure: 'Electric buses and dedicated cycle lanes on arterial roads.',
      Governance: 'Publish ward-level pollution data in real time.',
    },
  },
  {
    id: 'urban-unity',
    name: 'Urban Unity',
    tag: 'Centrist',
    accent: 'bg-blue-400',
    tagColor: 'text-blue-700 bg-blue-100/60',
    btnColor: 'from-blue-500 to-indigo-500',
    summary: 'A pragmatic infrastructure and digital-services agenda for growing cities.',
    promises: ['High-speed regional rail corridor', 'Single-window digital citizen services'],
    positions: {
      Economy: 'Incentives for small businesses and start-up incubators in tier-2 cities.',
      Environment: 'Gradual shift to EV fleets with charging-station subsidies.',
      Healthcare: 'Tele-medicine kiosks in every ward.',
      Education: 'Smart classrooms and teacher-training partnerships.',
      Infrastructure: 'Regional rail, ring roads and 24x7 piped water.',
      Governance: 'All municipal services online with time-bound delivery.',
    },
  },
  {
    id: 'liberty-core',
    name: 'Liberty Core',
    tag: 'Libertarian',
    accent: 'bg-amber-400',
    tagColor: 'text-amber-700 bg-amber-100/60',
    btnColor: 'from-amber-500 to-orange-500',
    summary: 'Lower taxes, lighter regulation and strong data-privacy protections.',
    promises: ['Simplified flat business tax', 'Strong personal data-privacy charter'],
    positions: {
      Economy: 'Cut compliance burden and simplify the tax structure for businesses.',
      Environment: 'Market-based pollution credits instead of blanket bans.',
      Healthcare: 'Health savings accounts and more private-public partnerships.',
      Education: 'School vouchers and choice for parents.',
      Infrastructure: 'Build-operate-transfer model for highways and ports.',
      Governance: 'Sunset clauses on new regulations; independent privacy regulator.',
    },
  },
  {
    id: 'social-pulse',
    name: 'Social Pulse',
    tag: 'Progressive',
    accent: 'bg-pink-400',
    tagColor: 'text-pink-700 bg-pink-100/60',
    btnColor: 'from-pink-500 to-rose-500',
    summary: 'A welfare-led programme on childcare, housing, wages and mental health.',
    promises: ['Free public childcare centres', 'Mental-health funding boost', 'Affordable rental housing', 'Higher minimum wage'],
    positions: {
      Economy: 'Raise minimum wage and expand rural employment guarantees.',
      Environment: 'Community-owned solar cooperatives.',
      Healthcare: 'Double mental-health budget; free essential medicines.',
      Education: 'Free breakfast and lunch in government schools.',
      Infrastructure: 'Affordable rental housing near transit hubs.',
      Governance: 'Participatory budgeting in every ward.',
    },
  },
  {
    id: 'heritage-guard',
    name: 'Heritage Guard',
    tag: 'Conservative',
    accent: 'bg-slate-400',
    tagColor: 'text-slate-700 bg-slate-100/60',
    btnColor: 'from-slate-600 to-slate-800',
    summary: 'Security, tradition and preservation of cultural heritage.',
    promises: ['Stronger identity-document security', 'Restoration of heritage sites'],
    positions: {
      Economy: 'Support for traditional crafts, MSMEs and agriculture.',
      Environment: 'Protect sacred groves and river ghats.',
      Healthcare: 'Integrate traditional medicine centres with primary care.',
      Education: 'Emphasis on regional languages and history.',
      Infrastructure: 'Heritage-sensitive urban development rules.',
      Governance: 'Tighter internal security and police modernisation.',
    },
  },
];
