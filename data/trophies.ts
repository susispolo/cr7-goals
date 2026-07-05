import { Trophy } from "@/lib/types";

// Complete trophy cabinet — 35 senior career trophies
// Source: Wikipedia "List of career achievements by Cristiano Ronaldo" (June 30, 2026)
export const trophies: Trophy[] = [
  // ── Sporting CP ──────────────────────────────────────────────
  { name: "Supertaça Cândido de Oliveira", image: "/images/sporting lsbon.jpg", count: 1, club: "Sporting CP", year: "2002" },

  // ── Manchester United (2003-2009) ────────────────────────────
  { name: "Premier League", image: "/images/premier league.jpg", count: 3, club: "Manchester United", years: "2006-07, 2007-08, 2008-09" },
  { name: "FA Cup", image: "/images/man united 2008.jpg", count: 1, club: "Manchester United", year: "2003-04" },
  { name: "League Cup", image: "/images/man united 2008.jpg", count: 2, club: "Manchester United", years: "2005-06, 2008-09" },
  { name: "Community Shield", image: "/images/man united 2008.jpg", count: 1, club: "Manchester United", year: "2007" },
  { name: "Champions League", image: "/images/champions league.jpg", count: 1, club: "Manchester United", year: "2007-08" },
  { name: "Club World Cup", image: "/images/club world cup.jpg", count: 1, club: "Manchester United", year: "2008" },

  // ── Real Madrid (2009-2018) ─────────────────────────────────
  { name: "La Liga", image: "/images/la liga.jpg", count: 2, club: "Real Madrid", years: "2011-12, 2016-17" },
  { name: "Copa del Rey", image: "/images/real madrid white kit.jpg", count: 2, club: "Real Madrid", years: "2010-11, 2013-14" },
  { name: "Supercopa de España", image: "/images/real madrid white kit.jpg", count: 2, club: "Real Madrid", years: "2012, 2017" },
  { name: "Champions League", image: "/images/champions league.jpg", count: 4, club: "Real Madrid", years: "2013-14, 2015-16, 2016-17, 2017-18" },
  { name: "UEFA Super Cup", image: "/images/champions league.jpg", count: 2, club: "Real Madrid", years: "2014, 2017" },
  { name: "Club World Cup", image: "/images/club world cup.jpg", count: 3, club: "Real Madrid", years: "2014, 2016, 2017" },

  // ── Juventus (2018-2021) ────────────────────────────────────
  { name: "Serie A", image: "/images/serie A.jpg", count: 2, club: "Juventus", years: "2018-19, 2019-20" },
  { name: "Supercoppa Italiana", image: "/images/serie A.jpg", count: 2, club: "Juventus", years: "2018, 2020" },
  { name: "Coppa Italia", image: "/images/serie A.jpg", count: 1, club: "Juventus", year: "2020-21" },

  // ── Al Nassr (2023-present) ─────────────────────────────────
  { name: "Arab Club Champions Cup", image: "/images/al nasr yellow.jpg", count: 1, club: "Al Nassr", year: "2023" },
  { name: "Saudi Pro League", image: "/images/al nasr yellow.jpg", count: 1, club: "Al Nassr", year: "2025-26" },

  // ── Portugal ────────────────────────────────────────────────
  { name: "Euro 2016", image: "/images/euro.jpg", count: 1, club: "Portugal", year: "2016" },
  { name: "Nations League", image: "/images/uefa nations league.JPG", count: 2, club: "Portugal", years: "2019, 2024-25" },

  // ── Individual ──────────────────────────────────────────────
  { name: "Ballon d'Or", image: "/images/ballon dor.jpg", count: 5, individual: true, years: "2008, 2013, 2014, 2016, 2017" },
  { name: "European Golden Shoe", image: "/images/ballon dor.jpg", count: 4, individual: true, years: "2008, 2011, 2014, 2015" },
  { name: "FIFA Best Player", image: "/images/ballon dor.jpg", count: 2, individual: true, years: "2016, 2017" },
  { name: "UEFA Player of the Year", image: "/images/champions league.jpg", count: 3, individual: true, years: "2014, 2016, 2017" },
  { name: "Pichichi Trophy", image: "/images/la liga.jpg", count: 3, individual: true, years: "2011, 2014, 2015" },
];
