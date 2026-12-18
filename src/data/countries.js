export const COUNTRIES = {
  IND: { code: 'IND', name: 'India', flag: '🇮🇳', color: '#1b5eb8', accent: '#ff9933' },
  AUS: { code: 'AUS', name: 'Australia', flag: '🇦🇺', color: '#166f3e', accent: '#f0c419' },
  ENG: { code: 'ENG', name: 'England', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', color: '#153462', accent: '#c8102e' },
  PAK: { code: 'PAK', name: 'Pakistan', flag: '🇵🇰', color: '#0f5d38', accent: '#7cd49c' },
  WI: { code: 'WI', name: 'West Indies', flag: '🌴', color: '#6b1829', accent: '#d4a63f' },
  SA: { code: 'SA', name: 'South Africa', flag: '🇿🇦', color: '#0d5e3a', accent: '#e6b822' },
  NZ: { code: 'NZ', name: 'New Zealand', flag: '🇳🇿', color: '#1d242e', accent: '#9fb3c8' },
  SL: { code: 'SL', name: 'Sri Lanka', flag: '🇱🇰', color: '#123d7a', accent: '#e8b630' },
  BAN: { code: 'BAN', name: 'Bangladesh', flag: '🇧🇩', color: '#0b5c43', accent: '#d82b3a' },
  AFG: { code: 'AFG', name: 'Afghanistan', flag: '🇦🇫', color: '#154d8c', accent: '#d12638' },
};

export const ERAS = [
  {
    id: 'pioneer',
    label: 'Pioneers (1877–1970)',
    short: 'Pioneers',
    range: '1877–1970',
    tagline: 'The birth of Test cricket, uncovered pitches, timeless Tests, and foundational legends.',
    description:
      'From the inaugural 1877 Test match in Melbourne to the Bodyline series, the golden 1930s–1950s batting maestros, and the rise of West Indian calypso cricket before limited-overs internationals existed.',
    keyMilestones: [
      '1877: First official Test match (Australia vs England at MCG)',
      '1909: Imperial Cricket Conference (ICC) founded',
      '1930–1948: Sir Donald Bradman averages 99.94 across 52 Tests',
      '1956: Jim Laker takes 19/90 in a single Test at Old Trafford',
      '1960: First Tied Test at Brisbane (Australia vs West Indies)',
    ],
  },
  {
    id: 'golden',
    label: 'Golden Era (1971–1999)',
    short: 'Golden Era',
    range: '1971–1999',
    tagline: 'Birth of ODI cricket, World Series revolution, fearsome pace quartets, and reverse swing.',
    description:
      'Limited-overs cricket arrived in 1971, followed by the 1975 inaugural World Cup, Kerry Packer’s World Series revolution (colored clothing & floodlights), West Indies’ 15-year unbeaten Test reign, and Asian triumphs.',
    keyMilestones: [
      '1971: First ODI played at Melbourne (AUS vs ENG)',
      '1975: Inaugural Men’s Cricket World Cup won by West Indies (1973 Women’s WC won by England)',
      '1977: World Series Cricket introduces white balls, floodlights & helmets',
      '1983 & 1992: India and Pakistan break traditional dominance with iconic World Cup wins',
      '1990s: Reverse swing (Wasim & Waqar) and wrist-spin revival (Shane Warne & Muralitharan)',
    ],
  },
  {
    id: 'modern',
    label: 'Modern Masters (2000–2016)',
    short: 'Modern Masters',
    range: '2000–2016',
    tagline: 'The 2000s batting boom, T20 explosion, IPL launch, and golden generation of all-format greats.',
    description:
      'Cricket entered the high-scoring, globally televised T20 age. Sachin Tendulkar reached 100 international centuries, Murali hit 800 Test wickets, and T20I & franchise leagues reshaped player careers.',
    keyMilestones: [
      '2005: First Men’s T20 International (NZ vs AUS at Eden Park)',
      '2007: Inaugural ICC World T20 won by MS Dhoni’s India',
      '2008: Indian Premier League (IPL) transforms T20 economics & skills',
      '2010: Sachin Tendulkar scores first Men’s ODI double century (200*)',
      '2012: Tendulkar completes 100th international century',
    ],
  },
  {
    id: 'current',
    label: 'Current & New-Gen (2017–2026)',
    short: 'Current & New-Gen',
    range: '2017–2026',
    tagline: 'The Fab Four, pace bowling renaissance, Bazball, analytics, and global T20 dominance.',
    description:
      'Ultra-fit multi-format athletes, World Test Championship cycles, 360-degree T20 batting, explosive women’s cricket growth, and fearless young prodigies redefining strike rates across every format.',
    keyMilestones: [
      '2019: World Test Championship (WTC) launches; England wins epic 2019 ODI WC Super Over',
      '2021–2025: New Zealand, Australia & South Africa claim WTC maces',
      '2023: Virat Kohli breaks ODI centuries record (50th ODI 100 in WC semi-final)',
      '2024: India wins ICC Men’s T20 World Cup undefeated; Women’s cricket breaks attendance records',
      '2025–2026: New-gen stars (Jaiswal, Gill, Brook, Ravindra, Bumrah) dominate global cricket',
    ],
  },
];

export const FORMAT_DETAILS = [
  {
    id: 'test',
    name: 'Test Cricket',
    badge: 'TEST',
    inauguralYear: 1877,
    oversLimit: 'Unlimited (up to 5 days, 90 overs/day)',
    ballColor: 'Red (or Pink for Day-Night)',
    clothing: 'Traditional Whites / Creams',
    overview:
      'The oldest and ultimate test of technique, temperament, and endurance. Teams play up to two innings each across five days, crowned today by the ICC World Test Championship.',
    keyRules: [
      'Four innings maximum (two per side); follow-on applies with a 200-run lead in 5-day Tests.',
      'New ball available after every 80 overs; Kookaburra, Dukes, or SG balls depending on host nation.',
      'No fielding circle powerplays or bowler over limits.',
    ],
    benchMarks: {
      greatBatAvg: '50.00+',
      greatBowlAvg: 'Under 25.00',
      eliteMilestone: '10,000+ Runs / 400+ Wickets',
    },
  },
  {
    id: 'odi',
    name: 'One Day International (ODI)',
    badge: 'ODI',
    inauguralYear: 1971,
    oversLimit: '50 Overs per innings',
    ballColor: 'White (two new balls, one from each end)',
    clothing: 'Colored National Kits',
    overview:
      'The tactical bridge between patience and power-hitting, home to cricket’s most storied tournament: the quadrennial ICC Cricket World Cup.',
    keyRules: [
      'Three Powerplays: P1 (Overs 1–10, max 2 fielders outside 30-yard circle), P2 (11–40, max 4), P3 (41–50, max 5).',
      'Each bowler is restricted to a maximum of 10 overs.',
      'Strict wide and bouncer regulations; Tied matches resolved via Super Over in ICC knockouts.',
    ],
    benchMarks: {
      greatBatAvg: '45.00+ (SR 90+)',
      greatBowlAvg: 'Under 28.00 (Econ < 5.0)',
      eliteMilestone: '10,000+ Runs / 300+ Wickets',
    },
  },
  {
    id: 't20i',
    name: 'Twenty20 International (T20I)',
    badge: 'T20I',
    inauguralYear: 2005,
    oversLimit: '20 Overs per innings',
    ballColor: 'White',
    clothing: 'Colored National Kits',
    overview:
      'Cricket’s fastest-growing global format—three-hour high-octane contests built on boundary hitting, death-over yorkers, and innovative fielding.',
    keyRules: [
      'Powerplay in overs 1–6 (max 2 fielders outside the 30-yard circle); max 5 outside thereafter.',
      'Maximum 4 overs per bowler; Free Hit awarded after every no-ball.',
      'Over-rate penalty brings an extra fielder inside the circle if a team falls behind time.',
    ],
    benchMarks: {
      greatBatAvg: '32.00+ (SR 140+)',
      greatBowlAvg: 'Under 22.00 (Econ < 7.5)',
      eliteMilestone: '3,000+ Runs / 120+ Wickets',
    },
  },
  {
    id: 'domestic',
    name: 'First-Class & Franchise T20',
    badge: 'FC / T20',
    inauguralYear: 1895,
    oversLimit: 'Multi-day FC / 20-over T20 Leagues (IPL, BBL, PSL, Blast)',
    ballColor: 'Red (FC) / White (Franchise T20)',
    clothing: 'Whites (FC) / Franchise Kits (T20)',
    overview:
      'The domestic bedrock and franchise powerhouse of cricket—from W.G. Grace and Jack Hobbs’s First-Class centuries to IPL, BBL, WPL, and global T20 records.',
    keyRules: [
      'First-Class matches span 3–5 days with two innings per team (Ranji Trophy, Sheffield Shield, County Championship).',
      'Franchise T20 leagues (IPL, WPL, BBL, PSL, SA20, The Hundred) bring international stars onto shared rosters.',
      'Impact Player / tactical substitutions featured in select modern T20 competitions.',
    ],
    benchMarks: {
      greatBatAvg: '50.00+ (FC) / SR 145+ (T20)',
      greatBowlAvg: 'Under 24.00',
      eliteMilestone: '20,000+ FC Runs / 5,000+ T20 Runs',
    },
  },
];
