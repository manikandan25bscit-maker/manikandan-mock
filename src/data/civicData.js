export const CIVIC_TRACKS = [
  {
    id: 'constitution',
    title: 'Rights & Constitution',
    category: 'Rights',
    description: 'Master fundamental rights, duties, and the core principles that protect every citizen.',
    difficulty: 'Beginner',
    duration: '4 min',
    xp: 120,
    color: '#3b5bdb',
    bg: '#eef2ff',
    icon: 'Scale',
    questions: [
      {
        q: 'Which right allows citizens to express opinions, assemble peacefully, and form associations?',
        options: ['Right to Equality', 'Right to Freedom', 'Right to Property', 'Right to Vote'],
        answer: 1,
        explanation: 'The Right to Freedom protects speech, peaceful assembly, movement, and association within reasonable legal limits.',
      },
      {
        q: 'What is the primary purpose of a constitution in a democracy?',
        options: [
          'To list only tax rates for citizens',
          'To define government powers and protect citizens’ rights',
          'To replace all local laws',
          'To elect judges permanently',
        ],
        answer: 1,
        explanation: 'A constitution is the supreme law that balances government authority and safeguards fundamental freedoms.',
      },
      {
        q: 'True or False: Fundamental rights can never be challenged or reviewed by courts.',
        options: ['True — courts have no role', 'False — independent courts protect these rights'],
        answer: 1,
        explanation: 'An independent judiciary enforces constitutional rights and strikes down laws that violate them.',
      },
    ],
  },
  {
    id: 'elections',
    title: 'Elections & Voting',
    category: 'Democracy',
    description: 'Understand how ballots work, why voter turnout matters, and how representatives are chosen.',
    difficulty: 'Beginner',
    duration: '3 min',
    xp: 100,
    color: '#0ca678',
    bg: '#e6fcf5',
    icon: 'Vote',
    questions: [
      {
        q: 'What makes a democratic election free and fair?',
        options: [
          'Only one party appears on the ballot',
          'Secret ballots, independent oversight, and equal access',
          'Mandatory voting for a single candidate',
          'Counting votes in private without observers',
        ],
        answer: 1,
        explanation: 'Secret ballots protect voter choice, while independent oversight keeps the process transparent and fair.',
      },
      {
        q: 'Why do local elections often have the biggest impact on daily life?',
        options: [
          'They control international treaties',
          'They decide schools, roads, water, and local safety budgets',
          'They only happen once every 20 years',
          'They require no voter registration',
        ],
        answer: 1,
        explanation: 'Municipal and local councils directly manage parks, transit, sanitation, roads, and neighborhood services.',
      },
      {
        q: 'What is civic misinformation during an election?',
        options: [
          'Official polling-station maps',
          'False or misleading claims about when, where, or how to vote',
          'Non-partisan candidate debates',
          'Verified election results',
        ],
        answer: 1,
        explanation: 'Always double-check voting dates and locations against official election commission sources.',
      },
    ],
  },
  {
    id: 'local-gov',
    title: 'Local Governance Lab',
    category: 'Community',
    description: 'Explore how city councils, budgets, and public hearings turn citizen ideas into action.',
    difficulty: 'Intermediate',
    duration: '5 min',
    xp: 150,
    color: '#e67700',
    bg: '#fff4e6',
    icon: 'Building2',
    questions: [
      {
        q: 'What is the most effective first step to request a new crosswalk near a school?',
        options: [
          'Ignore it and hope someone notices',
          'Submit a petition or attend a local council public hearing',
          'Paint the road yourself at night',
          'Wait for the next national election',
        ],
        answer: 1,
        explanation: 'Public hearings and formal petitions put neighborhood safety requests directly on the local agenda.',
      },
      {
        q: 'What is a participatory budget?',
        options: [
          'A budget decided only by private companies',
          'A process where residents vote on how to spend part of public funds',
          'A tax paid only by homeowners',
          'A secret emergency fund',
        ],
        answer: 1,
        explanation: 'Participatory budgeting empowers citizens to propose and vote on real community projects.',
      },
      {
        q: 'How are public roads, libraries, and fire stations primarily funded?',
        options: ['Social media likes', 'Public taxes and municipal revenues', 'Private lottery tickets only', 'Bank loans with no repayment'],
        answer: 1,
        explanation: 'Local and national taxes pool resources so everyone can share essential public infrastructure.',
      },
    ],
  },
  {
    id: 'media-literacy',
    title: 'Digital Civic Literacy',
    category: 'Media',
    description: 'Spot deepfakes, verify viral news, and practice respectful online civic dialogue.',
    difficulty: 'Intermediate',
    duration: '4 min',
    xp: 130,
    color: '#7048e8',
    bg: '#f3f0ff',
    icon: 'ShieldCheck',
    questions: [
      {
        q: 'A viral post claims a major new law passed today, with no source link. What should you do?',
        options: [
          'Share it immediately so friends know',
          'Verify it using official government sites or multiple credible outlets',
          'Comment angrily without reading',
          'Trust it if it has many likes',
        ],
        answer: 1,
        explanation: 'High engagement does not equal truth. Lateral reading across reliable sources prevents spreading rumors.',
      },
      {
        q: 'What is the "SIFT" method used for?',
        options: ['Sorting email spam', 'Fact-checking online information quickly', 'Coding websites', 'Registering to vote'],
        answer: 1,
        explanation: 'SIFT stands for Stop, Investigate the source, Find better coverage, and Trace claims to the original context.',
      },
      {
        q: 'Why is respectful disagreement important in civic spaces?',
        options: [
          'It ends all debate immediately',
          'It lets communities solve shared problems without polarization',
          'It guarantees one person always wins',
          'It hides differing viewpoints',
        ],
        answer: 1,
        explanation: 'Healthy democracies rely on citizens listening to diverse perspectives and seeking constructive compromises.',
      },
    ],
  },
  {
    id: 'climate-civics',
    title: 'Green & Clean Cities',
    category: 'Community',
    description: 'Learn how civic policy, recycling, and public transit build sustainable neighborhoods.',
    difficulty: 'Beginner',
    duration: '3 min',
    xp: 110,
    color: '#2b8a3e',
    bg: '#ebfbee',
    icon: 'Leaf',
    questions: [
      {
        q: 'Which city policy most directly reduces traffic emissions?',
        options: [
          'Closing public bus routes',
          'Investing in safe cycling lanes and reliable public transit',
          'Removing sidewalks',
          'Banning carpooling',
        ],
        answer: 1,
        explanation: 'Accessible public transit and bike networks give residents low-carbon ways to commute.',
      },
      {
        q: 'What is civic stewardship?',
        options: [
          'Caring for shared public spaces and future generations',
          'Only looking after your own driveway',
          'Ignoring park litter',
          'Avoiding community meetings',
        ],
        answer: 0,
        explanation: 'Stewardship means taking active responsibility for parks, waterways, and neighborhood well-being.',
      },
    ],
  },
  {
    id: 'justice-basics',
    title: 'Justice & Rule of Law',
    category: 'Rights',
    description: 'Discover how courts, mediation, and equal protection keep communities fair for all.',
    difficulty: 'Advanced',
    duration: '5 min',
    xp: 160,
    color: '#c2255c',
    bg: '#fff0f6',
    icon: 'Landmark',
    questions: [
      {
        q: 'What does "Rule of Law" mean?',
        options: [
          'Leaders are above the law',
          'Everyone—including leaders—must follow the same publicly known laws',
          'Only courts decide what laws to write',
          'Laws change secretly every week',
        ],
        answer: 1,
        explanation: 'Under the rule of law, no one is above the law and justice is applied equally and fairly.',
      },
      {
        q: 'Why is the principle of "innocent until proven guilty" vital?',
        options: [
          'It protects people from unfair punishment without evidence',
          'It prevents trials from ever happening',
          'It removes the need for lawyers',
          'It only applies to minor fines',
        ],
        answer: 0,
        explanation: 'Requiring proof in a fair trial protects every citizen against wrongful accusation.',
      },
    ],
  },
];

export const SCENARIO_GAMES = [
  {
    id: 'park-budget',
    tag: 'Civic Dilemma #1',
    title: 'The Neighborhood Park Budget',
    prompt:
      'Your city has $50,000 left in its community fund. Residents are split between fixing broken streetlights, adding a kids’ playground, or building a community garden. What is the best civic approach?',
    choices: [
      {
        text: 'Host a quick open town hall so residents can rank priorities and split funds fairly.',
        correct: true,
        feedback:
          'Great civic leadership! Listening to residents and finding a transparent, balanced compromise builds public trust and solves safety + community needs together.',
      },
      {
        text: 'Spend all $50,000 on whichever option you personally like best without asking.',
        correct: false,
        feedback:
          'Deciding unilaterally can leave urgent safety concerns like lighting unaddressed and reduce trust in local decisions.',
      },
      {
        text: 'Freeze the money until next year so no one argues.',
        correct: false,
        feedback:
          'Delaying action avoids debate, but it also leaves the neighborhood without needed improvements.',
      },
    ],
  },
  {
    id: 'viral-rumor',
    tag: 'Civic Dilemma #2',
    title: 'The Viral Water Rumor',
    prompt:
      'A message in your neighborhood group chat claims tap water is unsafe tomorrow—with no official link. People are starting to panic. What do you do?',
    choices: [
      {
        text: 'Forward the warning immediately just to be safe.',
        correct: false,
        feedback:
          'Unverified forwards amplify panic. A quick check takes 30 seconds and helps your whole neighborhood.',
      },
      {
        text: 'Check the city water authority’s official site and share the verified update calmly.',
        correct: true,
        feedback:
          'Spot on! Verifying with primary sources and sharing calm, factual links is a core digital citizenship habit.',
      },
      {
        text: 'Leave the chat so you do not have to deal with it.',
        correct: false,
        feedback:
          'Stepping away avoids conflict, but it misses a chance to help neighbors stay accurately informed.',
      },
    ],
  },
  {
    id: 'school-crosswalk',
    tag: 'Civic Dilemma #3',
    title: 'Safe Streets Outside School',
    prompt:
      'Cars frequently speed past the local elementary school during drop-off. You want the city to install speed bumps and clearer signs. What works best?',
    choices: [
      {
        text: 'Collect neighbor signatures, document peak traffic times, and present at the council meeting.',
        correct: true,
        feedback:
          'Excellent! Combining evidence with community support gives city engineers and council members a clear, actionable proposal.',
      },
      {
        text: 'Complain once online without tagging any local office.',
        correct: false,
        feedback:
          'Online venting raises awareness, but formal requests and data are what actually trigger municipal safety reviews.',
      },
      {
        text: 'Block the street with parked cars every morning.',
        correct: false,
        feedback:
          'Unauthorized roadblocks can be unsafe and illegal for emergency vehicles. Stick to safe, organized civic channels.',
      },
    ],
  },
];

export const INITIAL_LEADERBOARD = [
  { name: 'Ananya R.', initials: 'AR', xp: 940 },
  { name: 'Karthik M.', initials: 'KM', xp: 780 },
  { name: 'Meera S.', initials: 'MS', xp: 620 },
  { name: 'David L.', initials: 'DL', xp: 450 },
];

export const BADGE_DEFS = [
  { id: 'civic-beginner', label: 'Civic Beginner', minXp: 100, desc: 'Reach 100 XP' },
  { id: 'constitution-explorer', label: 'Constitution Explorer', minXp: 200, desc: 'Reach 200 XP' },
  { id: 'democracy-champion', label: 'Democracy Champion', minXp: 350, desc: 'Reach 350 XP' },
  { id: 'quiz-master', label: 'Quiz Master', minXp: 500, desc: 'Reach 500 XP' },
  { id: 'civic-hero', label: 'Civic Hero', minXp: 700, desc: 'Reach 700 XP' },
];
