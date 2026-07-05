import type { Translations } from "./types";

export const en = {
  hero: {
    subtitle: "Cristiano Ronaldo",
    careerGoals: "Career Goals",
    goalsToGo: "goals to 1000",
    clickToView: "Click to view stats →",
    scroll: "Scroll",
  },
  nav: {
    journey: "Journey",
    stats: "Stats",
    records: "Records",
  },
  mobileMenu: {
    careerGoals: "976 CAREER GOALS",
  },
  loading: {
    goalsLoaded: "GOALS LOADED",
  },
  stats: {
    badge: "Numbers",
    heading: "Career Statistics",
    description: "The numbers behind the greatest career in football",
    totalGoals: "Total Goals",
    assists: "Assists",
    hatTricks: "Hat-tricks",
    penalties: "Penalties",
    freeKicks: "Free Kicks",
    appearances: "Appearances",
    goalsByMinute: "Goals by Match Minute",
    goalsByBodyPart: "Goals by Body Part",
    rightFoot: "Right Foot",
    leftFoot: "Left Foot",
    header: "Header",
    goalsByCompetition: "Goals by Competition",
    goalsByClubEra: "Goals by Club Era",
    laLiga: "La Liga",
    international: "International",
    championsLeague: "Champions League",
    premierLeague: "Premier League",
    saudiProLeague: "Saudi Pro League",
    serieA: "Serie A",
  },
  trophies: {
    honours: "Honours",
    heading: "Trophy Cabinet",
    description: (n: number) =>
      `${n} senior career trophies across five leagues, European competitions, and international football`,
    title: "title",
    titles: "titles",
    sportingCP: "Sporting CP",
    manchesterUnited: "Manchester United",
    realMadrid: "Real Madrid",
    juventus: "Juventus",
    alNassr: "Al Nassr",
    portugal: "Portugal",
    individual: "Individual",
  },
  bestGoals: {
    heading: "Greatest Moments",
    description: "The milestones and iconic goals that defined a legacy",
    goalNumber: (id: number) => (id < 100 ? `Goal #${id}` : `${id}+ Goals`),
  },
  records: {
    badge: "Records",
    heading: "Records & Achievements",
    description: "The records that define the greatest goal scorer of all time",
    quote:
      "I don't have to show anything to anyone. There is nothing to prove.",
    quoteAuthor: "Cristiano Ronaldo",
  },
  eras: {
    present: "Present",
    goals: "goals",
    explore: "Explore",
    sporting: {
      name: "Sporting CP",
      description:
        "Where it all began. A young Ronaldo bursting onto the scene at Sporting CP, dazzling defenders with his pace and skill. His performance against Manchester United in a friendly was so impressive that Sir Alex Ferguson signed him within 24 hours.",
      moments: [
        "First professional goal vs Moreirense",
        "Impressive display vs Manchester United",
        "Signed by Sir Alex Ferguson",
      ],
    },
    "man-utd-1": {
      name: "Manchester United",
      description:
        "The making of a legend. From a tricky winger to a goal-scoring machine, Ronaldo transformed under Sir Alex Ferguson. He won his first Ballon d'Or, Champions League title, and became the world's best player.",
      moments: [
        "First Premier League goal",
        "First Champions League goal",
        "Hat-trick vs Newcastle",
        "Champions League final goal vs Chelsea (2008)",
        "First Ballon d'Or (2008)",
        "Record 42 goals in 2007-08 season",
      ],
    },
    "real-madrid": {
      name: "Real Madrid",
      description:
        "The greatest goal-scoring period in football history. Ronaldo became Real Madrid's all-time top scorer, winning 4 Champions League titles and breaking seemingly every record imaginable. 450 goals in 438 appearances — a ratio that defies logic.",
      moments: [
        "Debut goal vs Almeria",
        "First El Clasico goal",
        "Record 48 goals in La Liga (2014-15)",
        "Champions League hat-trick vs Bayern Munich",
        "4-1 final vs Atletico Madrid (2014)",
        "Back-to-back Champions League titles (2016, 2017)",
        "Four Champions League titles total",
        "Became all-time top scorer",
      ],
    },
    juventus: {
      name: "Juventus",
      description:
        "A new challenge in Italy. Ronaldo adapted to Serie A with characteristic determination, becoming the fastest player to reach 100 goals for the club. He proved he could dominate in a third major league.",
      moments: [
        "Debut goal vs Sassuolo",
        "First hat-trick vs Atletico Madrid (Champions League)",
        "Fastest to 100 goals for Juventus",
        "Serie A champion in first season",
        "100th goal for Juventus",
      ],
    },
    "man-utd-2": {
      name: "Manchester United",
      description:
        "The return to Old Trafford. Ronaldo came back to where it all began, proving he could still score at the highest level. His second spell included crucial Champions League goals and moments of magic.",
      moments: [
        "Emotional return to Old Trafford",
        "Two goals on second debut vs Newcastle",
        "Champions League hat-trick vs Tottenham",
        "First player to score in every Champions League group stage match",
      ],
    },
    "al-nassr": {
      name: "Al Nassr",
      description:
        "The Saudi Arabian chapter. Ronaldo continues to break records and score goals at an incredible rate, bringing global attention to Saudi football while extending his legacy as the greatest goalscorer of all time.",
      moments: [
        "Debut vs Al Ettifaq",
        "First hat-trick in Saudi Pro League",
        "Reached 900 career goals",
        "129 goals and counting",
      ],
    },
    portugal: {
      name: "Portugal",
      description:
        "The greatest international goal scorer in football history. Ronaldo has represented Portugal for over two decades, leading them to Euro 2016 glory and becoming the all-time top scorer in international football.",
      moments: [
        "First international goal vs Greece",
        "Euro 2016 champion",
        "All-time international top scorer",
        "146 goals for Portugal",
        "Nations League winner (2019)",
      ],
    },
  },
  footer: {
    home: "Home",
    journey: "Journey",
    stats: "Stats",
    records: "Records",
    shareTitle: "CR7 Goals Tracker",
    shareText:
      "Track every one of Cristiano Ronaldo's 976 career goals",
    disclaimer:
      "Data sourced from Wikipedia, Transfermarkt & RSSSF. Last updated: July 2, 2026.",
    affiliate:
      "Not affiliated with Cristiano Ronaldo or any club.",
  },
  notFound: {
    heading: "404",
    description: "This page doesn't exist",
    humor: "Even CR7 can't score on every page",
    backToHome: "Back to Home",
  },
  eraPage: {
    backToJourney: "Back to Journey",
    backToHome: "Back to Home",
    eraNotFound: "Era Not Found",
    goalsScored: "goals scored",
    keyMoments: "Key Moments",
    allGoals: "All Goals",
    placeholder: (name: string, _count: number) =>
      `Goal list for ${name} will be populated with full data.`,
    goalsToDisplay: (count: number) => `${count} goals to be displayed`,
  },
  goalFilters: {
    filter: "Filter:",
    allClubs: "All Clubs",
    allCompetitions: "All Competitions",
    allSeasons: "All Seasons",
    allTypes: "All Types",
  },
  goalCard: {
    vs: "vs",
    home: "H",
    away: "A",
  },
  timeline: {
    heading: "Goal Timeline",
    description: (n: number) =>
      `${n} career goals — every single one documented`,
    showingFiltered: (n: number) => `Showing ${n} filtered goals`,
    goalRange: (start: number, end: number, total: number) =>
      `Goals ${start} - ${end} of ${total}`,
    showAll: (n: number) => `Show All ${n} Goals in This Range`,
    moreGoals: (n: number) => `${n} more goals`,
    showKeyGoals: "Show Key Goals Only",
    collapseToMilestones: "Collapse to milestones",
    showingAll: (n: number) => `Showing all ${n} goals in range`,
    showingOf: (showing: number, total: number) =>
      `Showing ${showing} of ${total} goals (milestones & highlights)`,
    sourceNote: "Data sourced from messivsronaldo.app — Last updated: June 30, 2026",
  },
  search: {
    placeholder: "Search goals by opponent, competition...",
    ariaLabel: "Search goals",
    clearLabel: "Clear search",
  },
  share: {
    copied: "Link copied to clipboard!",
    label: "Share",
  },
  scrollToTop: {
    label: "Scroll to top",
  },
  recordsList: [
    { title: "Most Career Goals", value: "976", description: "All-time record for most goals in professional football history", icon: "🏆" },
    { title: "Most International Goals", value: "146", description: "All-time leading goalscorer in international football", icon: "🌍" },
    { title: "Champions League Goals", value: "140", description: "All-time top scorer in UEFA Champions League history", icon: "⭐" },
    { title: "Most Hat-tricks", value: "66", description: "Record for most career hat-tricks in professional football", icon: "⚽" },
    { title: "European Championship Goals", value: "14", description: "All-time top scorer in European Championship history", icon: "🏅" },
    { title: "Fastest to 100 Goals", value: "105 games", description: "Fastest player to reach 100 goals at Real Madrid", icon: "⚡" },
    { title: "Most Goals in a Season", value: "69", description: "Record 69 goals in the 2011-12 season across all competitions", icon: "🔥" },
    { title: "World Cup Goals", value: "11", description: "Most goals at FIFA World Cup tournaments (6 editions)", icon: "🏆" },
    { title: "Ballon d'Or Awards", value: "5", description: "Five-time winner of football's most prestigious individual award", icon: "🥇" },
    { title: "Penalties Scored", value: "183/219", description: "83.6% penalty conversion rate — one of the most reliable in history", icon: "🎯" },
    { title: "Total Appearances", value: "1,350+", description: "Over 1,350 career appearances across all clubs and international duty", icon: "📋" },
    { title: "Career Assists", value: "261", description: "Not just a goalscorer — 261 career assists to his name", icon: "🅰️" },
  ],
  bestGoalsList: [
    { id: 1, title: "First Premier League Goal", description: "A stunning long-range strike against Portsmouth — the beginning of an era at Old Trafford", image: "/images/man united 2008.jpg", tags: ["premier-league", "debut"] },
    { id: 444, title: "Bicycle Kick vs Juventus", description: "The overhead kick that silenced the Allianz Stadium. Standing ovation from the Juve fans", image: "/images/bicycle kick.jpg", tags: ["worldie", "bicycle-kick"] },
    { id: 650, title: "Free Kick vs Spain (World Cup)", description: "The iconic equalizer in the 2018 World Cup group stage — Portugal 3-3 Spain", image: "/images/free kick.JPG", tags: ["worldcup", "free-kick"] },
    { id: 350, title: "900th Career Goal", description: "The historic milestone reached in Al Nassr yellow — a moment for the history books", image: "/images/al nasr yellow.jpg", tags: ["milestone", "historic"] },
    { id: 501, title: "UEFA Nations League Trophy", description: "Lifting the trophy with Portugal — dominance on the international stage", image: "/images/trophy.JPG", tags: ["trophy", "portugal"] },
    { id: 801, title: "GOLOOOO with Portugal", description: "The passionate celebration in red — 145 goals and counting for his country", image: "/images/portugal.jpg", tags: ["portugal", "celebration"] },
    { id: 100, title: "100th Career Goal", description: "A header against Reading — the first of many centuries of goals", image: "/images/man united 2008.jpg", tags: ["milestone", "header"] },
    { id: 200, title: "200th Career Goal", description: "A penalty against Barcelona at the Bernabéu — scoring in El Clásico", image: "/images/real madrid white kit.jpg", tags: ["milestone", "el-clasico"] },
    { id: 300, title: "300th Career Goal", description: "A brace against Celta Vigo — the goals just kept coming at Real Madrid", image: "/images/real madrid white kit.jpg", tags: ["milestone", "brace"] },
    { id: 400, title: "400th Career Goal", description: "A hat-trick against Celta Vigo — reaching 400 in just 438 games", image: "/images/real madrid white kit.jpg", tags: ["milestone", "hat-trick"] },
    { id: 502, title: "500th Career Goal", description: "A brace against Malmö in the Champions League — 500 and counting", image: "/images/real madrid white kit.jpg", tags: ["milestone", "champions-league"] },
    { id: 600, title: "600th Career Goal", description: "A penalty against Juventus in the Champions League quarter-final", image: "/images/real madrid white kit.jpg", tags: ["milestone", "champions-league"] },
    { id: 700, title: "700th Career Goal", description: "A penalty against Ukraine for Portugal — 700 career goals", image: "/images/portugal.jpg", tags: ["milestone", "portugal"] },
    { id: 802, title: "800th Career Goal", description: "Two goals against Arsenal at Old Trafford — reaching 800 career goals in a 3-2 win", image: "/images/man united 2008.jpg", tags: ["milestone", "premier-league"] },
    { id: 900, title: "900th Career Goal", description: "A penalty against Croatia for Portugal — the first player in history to reach 900 goals", image: "/images/portugal.jpg", tags: ["milestone", "portugal"] },
    { id: 976, title: "976th Career Goal", description: "The latest addition to the greatest goalscoring career in football history", image: "/images/al nasr yellow.jpg", tags: ["milestone", "record"] },
    { id: 140, title: "Champions League Record", description: "140 goals in the Champions League — the all-time top scorer in European football", image: "/images/champions league.jpg", tags: ["record", "champions-league"] },
    { id: 145, title: "International Goals Record", description: "146 goals for Portugal — the most by any player in international football history", image: "/images/portugal.jpg", tags: ["record", "portugal"] },
    { id: 5, title: "5 Ballon d'Or Awards", description: "Five-time winner of football's most prestigious individual award", image: "/images/ballon dor.jpg", tags: ["individual", "ballon-dor"] },
    { id: 4, title: "4 European Golden Shoes", description: "Four-time winner of the award for Europe's top goalscorer", image: "/images/ballon dor.jpg", tags: ["individual", "golden-shoe"] },
  ],
  persianPopup: {
    title: "زبان سایت را فارسی کنید!",
    subtitle: "برای تجربه به فارسی کلیک کنید",
    button: "فارسی",
    close: "بستن",
  },
  contact: {
    heading: "Get In Touch",
    description: "Have questions or want to connect? Reach out through Telegram or email.",
    telegram: "Telegram",
    email: "Email",
  },
} satisfies Translations;
