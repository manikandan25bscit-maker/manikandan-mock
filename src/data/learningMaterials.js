const LEVEL_TEMPLATE = (topic, focus) => ({
  beginner: {
    explanation: `${topic} introduces the foundational ideas every citizen should know. It explains ${focus.beginner} in plain, everyday language.`,
    facts: [
      `${topic} directly shapes how communities make fair decisions.`,
      `Every citizen can participate regardless of background.`,
    ],
    examples: [
      `Seeing ${topic.toLowerCase()} in action during a school or neighborhood meeting.`,
    ],
    definitions: [
      { term: 'Citizen', meaning: 'A legally recognized member of a country with rights and duties.' },
      { term: 'Civic', meaning: 'Relating to a city, community, or the responsibilities of citizens.' },
    ],
  },
  intermediate: {
    explanation: `At the intermediate level, ${topic} connects constitutional principles to real institutions. You will explore ${focus.intermediate}.`,
    facts: [
      `Written rules and independent oversight keep ${topic.toLowerCase()} transparent.`,
      `Public participation strengthens accountability.`,
    ],
    examples: [
      `Attending a local council hearing or reviewing a public budget report.`,
    ],
    definitions: [
      { term: 'Accountability', meaning: 'The obligation of leaders to explain and justify their decisions.' },
      { term: 'Transparency', meaning: 'Openness in government actions so citizens can verify them.' },
    ],
  },
  advanced: {
    explanation: `Advanced study of ${topic} examines constitutional checks, legal precedents, and ${focus.advanced}.`,
    facts: [
      `Independent courts interpret and safeguard ${topic.toLowerCase()} when disputes arise.`,
      `Balanced powers prevent any single branch from overreaching.`,
    ],
    examples: [
      `Analyzing how judicial review or constitutional amendments protect public interest.`,
    ],
    definitions: [
      { term: 'Judicial Review', meaning: 'The power of courts to review laws and strike down unconstitutional ones.' },
      { term: 'Rule of Law', meaning: 'The principle that all people and institutions are subject to the same laws.' },
    ],
  },
});

export const LEARNING_MATERIALS = {
  'indian-constitution': LEVEL_TEMPLATE('Indian Constitution', {
    beginner: 'the Preamble, supreme law, and why a constitution exists',
    intermediate: 'how Fundamental Rights, Directive Principles, and federalism work together',
    advanced: 'constitutional amendments, basic structure doctrine, and judicial interpretation',
  }),
  'fundamental-rights': LEVEL_TEMPLATE('Fundamental Rights', {
    beginner: 'equality, freedom of speech, and protection for every citizen',
    intermediate: 'how Article 32 and High Courts enforce rights through writs',
    advanced: 'reasonable restrictions and balancing individual liberty with public order',
  }),
  'fundamental-duties': LEVEL_TEMPLATE('Fundamental Duties', {
    beginner: 'respecting the Constitution, national heritage, and public property',
    intermediate: 'how Article 51A encourages scientific temper and environmental care',
    advanced: 'the relationship between enforceable rights and moral civic duties',
  }),
  democracy: LEVEL_TEMPLATE('Democracy', {
    beginner: 'government of the people, by the people, and for the people',
    intermediate: 'free press, opposition, and peaceful transfer of power',
    advanced: 'deliberative democracy, minority protections, and institutional resilience',
  }),
  elections: LEVEL_TEMPLATE('Elections', {
    beginner: 'how secret ballots and voting give every citizen an equal voice',
    intermediate: 'the role of the Election Commission and voter verification',
    advanced: 'electoral reforms, campaign finance transparency, and delimitation',
  }),
  'government-structure': LEVEL_TEMPLATE('Government Structure', {
    beginner: 'the three branches: Legislature, Executive, and Judiciary',
    intermediate: 'how bills become laws and how ministries implement policies',
    advanced: 'separation of powers, federalism, and inter-governmental checks',
  }),
  'local-government': LEVEL_TEMPLATE('Local Government', {
    beginner: 'how Panchayats and Municipalities care for roads, water, and schools',
    intermediate: 'ward committees, Gram Sabhas, and participatory budgeting',
    advanced: '73rd & 74th Amendments and fiscal devolution to local bodies',
  }),
  'civic-responsibilities': LEVEL_TEMPLATE('Civic Responsibilities', {
    beginner: 'keeping neighborhoods clean, following rules, and helping others',
    intermediate: 'verifying online information and participating in community drives',
    advanced: 'active advocacy, public-interest petitions, and sustainable stewardship',
  }),
};
