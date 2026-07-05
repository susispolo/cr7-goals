export interface Translations {
  hero: {
    subtitle: string;
    careerGoals: string;
    goalsToGo: string;
    clickToView: string;
    scroll: string;
  };
  nav: {
    journey: string;
    stats: string;
    records: string;
  };
  mobileMenu: {
    careerGoals: string;
  };
  loading: {
    goalsLoaded: string;
  };
  stats: {
    badge: string;
    heading: string;
    description: string;
    totalGoals: string;
    assists: string;
    hatTricks: string;
    penalties: string;
    freeKicks: string;
    appearances: string;
    goalsByMinute: string;
    goalsByBodyPart: string;
    rightFoot: string;
    leftFoot: string;
    header: string;
    goalsByCompetition: string;
    goalsByClubEra: string;
    laLiga: string;
    international: string;
    championsLeague: string;
    premierLeague: string;
    saudiProLeague: string;
    serieA: string;
  };
  trophies: {
    honours: string;
    heading: string;
    description: (n: number) => string;
    title: string;
    titles: string;
    sportingCP: string;
    manchesterUnited: string;
    realMadrid: string;
    juventus: string;
    alNassr: string;
    portugal: string;
    individual: string;
  };
  bestGoals: {
    heading: string;
    description: string;
    goalNumber: (id: number) => string;
  };
  records: {
    badge: string;
    heading: string;
    description: string;
    quote: string;
    quoteAuthor: string;
  };
  eras: {
    present: string;
    goals: string;
    explore: string;
    sporting: { name: string; description: string; moments: readonly string[] };
    "man-utd-1": { name: string; description: string; moments: readonly string[] };
    "real-madrid": { name: string; description: string; moments: readonly string[] };
    juventus: { name: string; description: string; moments: readonly string[] };
    "man-utd-2": { name: string; description: string; moments: readonly string[] };
    "al-nassr": { name: string; description: string; moments: readonly string[] };
    portugal: { name: string; description: string; moments: readonly string[] };
  };
  footer: {
    home: string;
    journey: string;
    stats: string;
    records: string;
    shareTitle: string;
    shareText: string;
    disclaimer: string;
    affiliate: string;
  };
  notFound: {
    heading: string;
    description: string;
    humor: string;
    backToHome: string;
  };
  eraPage: {
    backToJourney: string;
    backToHome: string;
    eraNotFound: string;
    goalsScored: string;
    keyMoments: string;
    allGoals: string;
    placeholder: (name: string, count: number) => string;
    goalsToDisplay: (count: number) => string;
  };
  goalFilters: {
    filter: string;
    allClubs: string;
    allCompetitions: string;
    allSeasons: string;
    allTypes: string;
  };
  goalCard: {
    vs: string;
    home: string;
    away: string;
  };
  timeline: {
    heading: string;
    description: (n: number) => string;
    showingFiltered: (n: number) => string;
    goalRange: (start: number, end: number, total: number) => string;
    showAll: (n: number) => string;
    moreGoals: (n: number) => string;
    showKeyGoals: string;
    collapseToMilestones: string;
    showingAll: (n: number) => string;
    showingOf: (showing: number, total: number) => string;
    sourceNote: string;
  };
  search: {
    placeholder: string;
    ariaLabel: string;
    clearLabel: string;
  };
  share: {
    copied: string;
    label: string;
  };
  scrollToTop: {
    label: string;
  };
  recordsList: Array<{
    title: string;
    value: string;
    description: string;
    icon: string;
  }>;
  bestGoalsList: Array<{
    id: number;
    title: string;
    description: string;
    image: string;
    tags: readonly string[];
  }>;
  persianPopup: {
    title: string;
    subtitle: string;
    button: string;
    close: string;
  };
  contact: {
    heading: string;
    description: string;
    telegram: string;
    email: string;
  };
}
