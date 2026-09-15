export type ReadingPaper = {
  title: string;
  authors: string;
  publication: string;
  href: string;
};

export type ReadingCollection = {
  title: string;
  papers: ReadingPaper[];
};

export const readingCollections: ReadingCollection[] = [
  {
    title: 'Chinese economy',
    papers: [
      {
        title:
          'Busting the “Princelings”: The Campaign Against Corruption in China’s Primary Land Market',
        authors: 'Ting Chen and James Kai-sing Kung',
        publication: 'Quarterly Journal of Economics, 2019',
        href: 'https://academic.oup.com/qje/article/134/1/185/5140154',
      },
      {
        title: 'Growing Like China',
        authors: 'Zheng Song, Kjetil Storesletten, and Fabrizio Zilibotti',
        publication: 'American Economic Review, 2011',
        href: 'https://www.aeaweb.org/articles?id=10.1257/aer.101.1.196',
      },
      {
        title:
          'From Imitation to Innovation: Where Is All That Chinese R&D Going?',
        authors:
          'Michael König, Kjetil Storesletten, Zheng Song, and Fabrizio Zilibotti',
        publication: 'Econometrica, 2022',
        href: 'https://onlinelibrary.wiley.com/doi/10.3982/ECTA18586',
      },
      {
        title:
          'Learn in Order to Practice: The Effect of Political Rotation on Local Comparative Advantage in China',
        authors: 'Justin Yifu Lin, Songrui Liu, Mingzhi Xu, and Haochen Zhang',
        publication: 'Working paper, 2024',
        href: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4744396',
      },
      {
        title: 'Misallocation and Manufacturing TFP in China and India',
        authors: 'Chang-Tai Hsieh and Peter J. Klenow',
        publication: 'Quarterly Journal of Economics, 2009',
        href: 'https://www.jstor.org/stable/40506263',
      },
      {
        title: 'Watering Down Environmental Regulation in China',
        authors: 'Guojun He, Shaoda Wang, and Bing Zhang',
        publication: 'Quarterly Journal of Economics, 2020',
        href: 'https://academic.oup.com/qje/article/135/4/2135/5860784',
      },
      {
        title:
          'Notching R&D Investment with Corporate Income Tax Cuts in China',
        authors:
          'Zhao Chen, Zhikuo Liu, Juan Carlos Suárez Serrato, and Daniel Yi Xu',
        publication: 'American Economic Review, 2021',
        href: 'https://www.aeaweb.org/articles?id=10.1257/aer.20191758',
      },
      {
        title:
          'Quid Pro Quo, Knowledge Spillover, and Industrial Quality Upgrading: Evidence from the Chinese Auto Industry',
        authors: 'Jie Bai, Panle Jia Barwick, Shengmao Cao, and Shanjun Li',
        publication: 'NBER Working Paper 27644, 2020',
        href: 'https://www.nber.org/papers/w27644',
      },
      {
        title: 'Migrants and Firms: Evidence from China',
        authors:
          'Clément Imbert, Marlon Seror, Yifan Zhang, and Yanos Zylberberg',
        publication: 'American Economic Review, 2022',
        href: 'https://www.aeaweb.org/articles?id=10.1257/aer.20191234',
      },
      {
        title: 'The Mandarin Model of Growth',
        authors: 'Wei Xiong',
        publication: 'American Economic Review, revise and resubmit',
        href: 'http://wxiong.mycpanel.princeton.edu/papers/Mandarin.pdf',
      },
      {
        title: 'Information Discovery in a Hybrid Economy',
        authors: 'Michael Sockin and Wei Xiong',
        publication: 'Working paper, 2024',
        href: 'http://wxiong.mycpanel.princeton.edu/papers/Information_Discovery.pdf',
      },
    ],
  },
  {
    title: 'Trade and space',
    papers: [
      {
        title:
          'The Impact of Trade on Intra-Industry Reallocations and Aggregate Industry Productivity',
        authors: 'Marc J. Melitz',
        publication: 'Econometrica, 2003',
        href: 'https://onlinelibrary.wiley.com/doi/abs/10.1111/1468-0262.00467',
      },
      {
        title:
          'Trade, Structural Transformation, and Development: Evidence from Argentina 1869–1914',
        authors: 'Pablo D. Fajgelbaum and Stephen J. Redding',
        publication: 'Journal of Political Economy, 2022',
        href: 'https://www.journals.uchicago.edu/doi/abs/10.1086/718915',
      },
      {
        title: 'Quantitative Urban Models: From Theory to Data',
        authors: 'Stephen J. Redding',
        publication: 'Journal of Economic Perspectives, 2023',
        href: 'https://www.aeaweb.org/articles?id=10.1257/jep.37.2.75',
      },
      {
        title: 'Urbanization and Structural Transformation',
        authors: 'Guy Michaels, Ferdinand Rauch, and Stephen J. Redding',
        publication: 'Quarterly Journal of Economics, 2012',
        href: 'https://academic.oup.com/qje/article/127/2/535/1824278',
      },
      {
        title: 'Innovation and Trade Policy in a Globalized World',
        authors: 'Ufuk Akcigit, Sina T. Ates, and Giammario Impullitti',
        publication: 'International Finance Discussion Paper 1230',
        href: 'https://ideas.repec.org/p/fip/fedgif/1230.html',
      },
      {
        title:
          'Trade Induced Technical Change? The Impact of Chinese Imports on Innovation, IT and Productivity',
        authors: 'Nicholas Bloom, Mirko Draca, and John Van Reenen',
        publication: 'Review of Economic Studies, 2016',
        href: 'https://academic.oup.com/restud/article/83/1/87/2461318',
      },
      {
        title: 'Trade and Innovation',
        authors: 'Marc J. Melitz and Stephen J. Redding',
        publication: 'NBER Working Paper 28945, 2021',
        href: 'https://www.nber.org/papers/w28945',
      },
      {
        title: 'International Trade and Innovation',
        authors: 'Ufuk Akcigit and Marc J. Melitz',
        publication: 'NBER Working Paper 29611, 2021',
        href: 'https://www.nber.org/papers/w29611',
      },
      {
        title:
          'Market Size and Spatial Growth: Evidence from Germany’s Post-War Population Expulsions',
        authors: 'Michael Peters',
        publication: 'Econometrica, 2022',
        href: 'https://onlinelibrary.wiley.com/doi/full/10.3982/ECTA18002',
      },
      {
        title: 'The Geography of Development',
        authors:
          'Klaus Desmet, Dávid Krisztián Nagy, and Esteban Rossi-Hansberg',
        publication: 'Journal of Political Economy, 2018',
        href: 'https://www.journals.uchicago.edu/doi/abs/10.1086/697084',
      },
      {
        title:
          'Hinterlands, City Formation and Growth: Evidence from the U.S. Westward Expansion',
        authors: 'Dávid Krisztián Nagy',
        publication: 'Review of Economic Studies, 2023',
        href: 'https://academic.oup.com/restud/article-abstract/90/6/3238/7017614',
      },
      {
        title:
          'Railroads of the Raj: Estimating the Impact of Transportation Infrastructure',
        authors: 'Dave Donaldson',
        publication: 'American Economic Review, 2018',
        href: 'https://dave-donaldson.com/wp-content/uploads/2018/03/Donaldson_RRRaj_AER.pdf',
      },
      {
        title: 'The Global Diffusion of Ideas',
        authors: 'Francisco J. Buera and Ezra Oberfield',
        publication: 'Econometrica, 2020',
        href: 'https://onlinelibrary.wiley.com/doi/abs/10.3982/ECTA14044',
      },
    ],
  },
  {
    title: 'Innovation and growth',
    papers: [
      {
        title: 'A Model of Growth Through Creative Destruction',
        authors: 'Philippe Aghion and Peter Howitt',
        publication: 'Econometrica, 1992',
        href: 'https://www.jstor.org/stable/2951599',
      },
      {
        title: 'Innovation, Reallocation, and Growth',
        authors:
          'Daron Acemoglu, Ufuk Akcigit, Harun Alp, Nicholas Bloom, and William R. Kerr',
        publication: 'American Economic Review, 2018',
        href: 'https://www.aeaweb.org/articles?id=10.1257/aer.20130470',
      },
      {
        title: 'Growth through Heterogeneous Innovations',
        authors: 'Ufuk Akcigit and William R. Kerr',
        publication: 'Journal of Political Economy, 2018',
        href: 'https://www.journals.uchicago.edu/doi/abs/10.1086/697901',
      },
      {
        title:
          'Back to Basics: Basic Research Spillovers, Innovation Policy, and Growth',
        authors: 'Ufuk Akcigit, Douglas Hanley, and Nicolas Serrano-Velarde',
        publication: 'Review of Economic Studies, 2021',
        href: 'https://academic.oup.com/restud/article/88/1/1/5922649',
      },
      {
        title: 'What Happened to US Business Dynamism?',
        authors: 'Ufuk Akcigit and Sina T. Ates',
        publication: 'Journal of Political Economy, 2023',
        href: 'https://www.journals.uchicago.edu/doi/abs/10.1086/724289',
      },
      {
        title: 'The Life Cycle of Products: Evidence and Implications',
        authors: 'David Argente, Munseob Lee, and Sara Moreira',
        publication: 'Journal of Political Economy, 2024',
        href: 'https://www.journals.uchicago.edu/doi/abs/10.1086/726704',
      },
      {
        title: 'Patents to Products: Product Innovation and Firm Dynamics',
        authors:
          'David Argente, Salomé Baslandze, Douglas Hanley, and Sara Moreira',
        publication: 'Working paper',
        href: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=3587377',
      },
      {
        title:
          'Trust and Innovation within the Firm: Evidence from Matched CEO-Firm Data',
        authors: 'Kieu-Trang Nguyen',
        publication: 'Working paper, 2023',
        href: 'https://sites.google.com/view/kieutrangnguyen/research?authuser=0',
      },
      {
        title: 'Scooped! Estimating Rewards for Priority in Science',
        authors: 'Ryan Reed Hill and Carolyn Stein',
        publication: 'Working paper, 2024',
        href: 'https://www.ryanreedhill.com/research',
      },
      {
        title:
          'Measuring the Private and Social Returns to R&D: Unintended Spillovers versus Technology Markets',
        authors: 'Pere Arqué-Castells and Daniel F. Spulber',
        publication: 'Journal of Political Economy, 2022',
        href: 'https://www.journals.uchicago.edu/doi/abs/10.1086/719908',
      },
      {
        title:
          'A Framework for Economic Growth with Capital-Embodied Technical Change',
        authors: 'Charles I. Jones and Jihee Kim Liu',
        publication: 'American Economic Review, 2024',
        href: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=uzkrkCUAAAAJ&sortby=pubdate&citation_for_view=uzkrkCUAAAAJ:S16KYo8Pm5AC',
      },
    ],
  },
];
