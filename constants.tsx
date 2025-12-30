
import { ProjectCategory, PortfolioItem, Skill, Aspiration } from './types';

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: '1',
    title: 'Comparative Analysis of Voter Turnout in Emerging Democracies',
    summary: 'A 5,000-word research paper evaluating the correlation between compulsory voting laws and public trust in institutions across 15 nations in the Global South.',
    category: ProjectCategory.RESEARCH,
    tags: ['Comparative Politics', 'Elections', 'Data Analysis'],
    fullContent: 'This research evaluates the correlation between compulsory voting laws and public trust in institutions across 15 nations. Utilizing regression analysis on World Values Survey data, the paper concludes that while turnout increases, trust exhibits a nonlinear relationship with mandate-driven participation...'
  },
  {
    id: '2',
    title: 'Policy Brief: Healthcare Reform in Developing Economies',
    summary: 'Evaluating universal basic healthcare implementation options with a focus on fiscal sustainability and decentralized delivery models.',
    category: ProjectCategory.RESEARCH,
    tags: ['Public Policy', 'Development', 'Economics'],
    fullContent: 'Comprehensive policy analysis of budget allocations and healthcare infrastructure in low-income regions. The brief recommends a public-private partnership model inspired by the Kerala and Scandinavian systems adjusted for regional fiscal constraints...'
  },
  {
    id: '3',
    title: 'Op-Ed: The Role of Social Media in Modern Electoral Campaigns',
    summary: 'Analysis of how algorithmic echo chambers are redefining political mobilization and voter persuasion in the 21st century.',
    category: ProjectCategory.COMMENTARY,
    tags: ['Political Communication', 'Social Media', 'Elections'],
  },
  {
    id: '4',
    title: 'Analysis: How Coalition Governments Shape Policy Outcomes',
    summary: 'A deep dive into power-sharing agreements in parliamentary systems and their impact on legislative speed vs. quality.',
    category: ProjectCategory.ANALYSIS,
    tags: ['Governance', 'Comparative Politics', 'Legislature'],
  },
  {
    id: '5',
    title: 'Visualization: Global Election Trends (2010-2024)',
    summary: 'An interactive dashboard mapping the rise of populist movements and shifts in youth voter alignment across the OECD.',
    category: ProjectCategory.DATA,
    tags: ['Data Viz', 'GIS', 'Demographics'],
  },
  {
    id: '6',
    title: 'Public Opinion Trends on Carbon Taxation',
    summary: 'Analyzing decade-long survey data to understand the psychological barriers to climate policy acceptance among rural demographics.',
    category: ProjectCategory.DATA,
    tags: ['Polling', 'Public Opinion', 'Environment'],
  },
  {
    id: '7',
    title: 'Presentation: The Future of Multipolar Governance',
    summary: 'Slide deck and talk delivered at the National Policy Forum regarding the transition of G20 roles in a fragmented global order.',
    category: ProjectCategory.ANALYSIS,
    tags: ['International Relations', 'G20', 'Global Affairs'],
  }
];

export const SKILLS: Record<string, Skill[]> = {
  analytical: [
    { name: 'Policy Research', description: 'Expertise in brief writing, stakeholder mapping, and comparative institutional analysis.', icon: '📜' },
    { name: 'Academic Synthesis', description: 'Ability to digest and summarize high-level academic articles and policy reports for diverse audiences.', icon: '📖' },
    { name: 'Data Interpretation', description: 'Advanced interpretation of polling data, election results, and socioeconomic indicators.', icon: '📊' },
    { name: 'Critical Reasoning', description: 'Rigorous application of political theory to contemporary governance challenges.', icon: '🧠' },
  ],
  knowledge: [
    { name: 'Int. Relations', description: 'In-depth knowledge of multilateral institutions, diplomacy, and global power shifts.', icon: '🌍' },
    { name: 'Political Theory', description: 'Strong foundation in classical and contemporary ideologies and their practical applications.', icon: '🏛️' },
    { name: 'Public Policy', description: 'Understanding of the legislative cycle, public administration, and regulatory frameworks.', icon: '⚖️' },
    { name: 'Electoral Behavior', description: 'Deep insight into voting patterns, party systems, and public opinion formation.', icon: '🗳️' },
  ],
  communication: [
    { name: 'Analytical Writing', description: 'Crafting persuasive essays, objective reports, and engaging op-eds for media outlets.', icon: '✍️' },
    { name: 'Public Speaking', description: 'Confident delivery of policy arguments in debates, seminars, and public forums.', icon: '🎙️' },
    { name: 'Media Commentary', description: 'Translating complex geopolitical issues into clear, accessible narratives for general audiences.', icon: '📺' },
  ]
};

export const ASPIRATIONS: Aspiration[] = [
  {
    period: 'Short-term',
    title: 'Academic & Research Excellence',
    goals: [
      'Complete undergraduate studies with distinction in Political Science.',
      'Publish at least three peer-reviewed essays in student-led journals.',
      'Engage in high-level Model UN and international policy competitions.',
      'Intern with a national-level policy research institute or think tank.'
    ]
  },
  {
    period: 'Medium-term',
    title: 'Professional Policy Immersion',
    goals: [
      'Secure a Research Associate role at a global think tank or NGO.',
      'Obtain a Master’s degree in Public Policy or International Relations from a premier institution.',
      'Develop a specialized niche in electoral analytics or digital governance.',
      'Publish frequent analytical commentary in leading national newspapers.'
    ]
  },
  {
    period: 'Long-term',
    title: 'Leading Political Voice',
    goals: [
      'Become a recognized Senior Political Analyst and Commentator.',
      'Advise national governments and international bodies on evidence-based policy.',
      'Establish a research foundation dedicated to democratic strengthening.',
      'Shape public discourse through regular media appearances and published books.'
    ]
  }
];
