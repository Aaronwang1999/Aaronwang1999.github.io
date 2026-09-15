export type ResearchProject = {
  slug: string;
  title: string;
  status: string;
  authors: string[];
  fields: string[];
  abstract?: string;
  note?: string;
  paperUrl?: string;
  publication?: string;
  featured?: boolean;
};

export const workingPapers: ResearchProject[] = [
  {
    slug: 'trade-integration-imitation-productivity',
    title: 'Trade Integration, Imitation, and Productivity Growth in China',
    status: 'Working paper',
    authors: ['Zhong Zhao', 'Xianqiang Zou'],
    fields: ['Trade', 'Productivity', 'Applied macroeconomics'],
    abstract:
      'Trade integration raised firm-level productivity by more than 10 percent while patenting declined. Using the staggered implementation of China’s Urban Integration Policy, the paper studies whether lower trade barriers reduced the cost of adopting existing technologies. Productivity gains were concentrated among non-patenting firms in the middle of the productivity distribution, while formal patent transfers, citations, and cooperative filings increased.',
    note:
      'Presented at the China International Conference in Macroeconomics, China Economics Summer Institute, Urban Economics Association, and other seminars. Best Paper at the 4th Annual International Conference on Development Theory in China. Honorable Mention for the UEA Prize for Best Student Paper.',
    paperUrl:
      'https://www.dropbox.com/scl/fi/cyn22slnoi7xndcvw8m1b/main.pdf?dl=0&rlkey=liweb2mdewmdx4gdjlmav9yi5&st=w6rv7qc3',
    featured: true,
  },
  {
    slug: 'misallocated-innovation-subsidies',
    title: 'The Misallocated Innovation Subsidies in Space',
    status: 'Preliminary',
    authors: ['Sheng Cai', 'Ningyuan Jia', 'Wei Xiang'],
    fields: ['Economic geography', 'Innovation', 'Applied macroeconomics'],
    abstract:
      'When productivity growth occurs through both own innovation and imitation of external ideas, place-based subsidies can create a distortion that uniform Pigouvian logic misses. Evidence from 3.2 million firm-year observations shows that subsidies raise productivity in knowledge-poor cities and lower it in knowledge-rich cities. A spatial general-equilibrium model quantifies the aggregate effects of the geographic dispersion in innovation-payoff wedges.',
    featured: true,
  },
  {
    slug: 'markets-for-ideas',
    title:
      'When Subsidies Spark Markets for Ideas: University Commercialization and Growth in China',
    status: 'Preliminary',
    authors: ['Xiaojie Liu'],
    fields: ['Growth', 'Creative destruction', 'Technology transfer'],
    abstract:
      'The staggered rollout of China’s National University Science Parks increased university patenting and patent transfers, shifted research toward applied projects, stimulated firm entry, and raised the probability that inventors became founders. The project studies how patent-evaluation and finance intermediaries reduced information asymmetry in technology markets.',
    featured: true,
  },
];

export const worksInProgress: ResearchProject[] = [
  {
    slug: 'innovation-imitation-tradeoff',
    title: 'The Innovation–Imitation Tradeoff: Micro Evidence, Macro Implications',
    status: 'Work in progress',
    authors: ['Sheng Cai', 'Ningyuan Jia', 'Wei Xiang'],
    fields: ['Growth', 'Imitation', 'Innovation'],
  },
  {
    slug: 'sources-of-leading-ideas',
    title: 'The Economics of Policy: On the Sources of Leading Ideas',
    status: 'Work in progress',
    authors: ['Qihang Zhang', 'Yibin Liu'],
    fields: ['Institutional economics', 'Political economy', 'NLP'],
    abstract:
      'This project constructs a bill-level dataset for the United States from 2010 to 2023 and uses natural-language methods to identify legislative ideas that influenced later policy. A text-based Bartik instrument studies how changes in economic fundamentals shape the introduction of new policy ideas.',
  },
  {
    slug: 'good-ideas-shrinking',
    title: 'Why Are Good Ideas Shrinking? On the Quantity–Quality Dynamics of Growth',
    status: 'Early stage',
    authors: [],
    fields: ['Growth', 'Economic theory', 'Macroeconomics'],
  },
  {
    slug: 'environmental-policy-coordination',
    title: 'The Economic Geography of Environmental Policy Coordination',
    status: 'Early stage',
    authors: ['Ningyuan Jia'],
    fields: ['Economic geography', 'Environment', 'Policy'],
  },
  {
    slug: 'productivity-geography',
    title: 'Heterogeneous Innovation and Productivity Geography',
    status: 'Early stage',
    authors: [],
    fields: ['Economic geography', 'Productivity', 'Macroeconomics'],
  },
  {
    slug: 'innovation-dynamics',
    title: 'Heterogeneous Innovation Dynamics in the Twenty-First Century',
    status: 'Early stage',
    authors: ['Qihang Zhang'],
    fields: ['Large language models', 'Machine learning', 'Innovation'],
  },
];

export const publications: ResearchProject[] = [
  {
    slug: 'system-gravity',
    title:
      'Efficient Utilization of Talents: System Gravity, Allocation of Talents and Productivity Growth',
    status: 'Published',
    authors: ['Zhong Zhao', 'Kai Hu'],
    fields: ['Productivity', 'Resource allocation'],
    publication: 'China Economic Quarterly, 2024, 24(1): 605–623',
    note: 'Lead author. Highest Honor Undergraduate Thesis.',
  },
  {
    slug: 'last-mile-technology-transfer',
    title: 'How to Get Through the “Last Mile” of University Technology Transfer?',
    status: 'Published',
    authors: ['Kai Hu'],
    fields: ['Innovation', 'Applied microeconomics'],
    publication:
      'The Journal of Quantitative & Technical Economics, 2023, 40(4): 5–27',
    note: 'Corresponding author. Lead article.',
  },
];

export const featuredResearch = workingPapers.filter((paper) => paper.featured);
