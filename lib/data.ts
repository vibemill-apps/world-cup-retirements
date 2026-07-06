export interface CardItem {
  id: number;
  headline: string;
  body: string;
  category: string;
  status: string;
  date: string;
  source: string;
  sourceUrl: string;
  imageColor: string;
  initials: string;
}

export const allCards: CardItem[] = [
  {
    id: 1,
    headline: "Cristiano Ronaldo Confirms 2026 Is His Last World Cup",
    body: "The Portuguese captain told Fabrizio Romano ahead of the Round of 16 that this tournament will be his final appearance. At 40, he has never won the World Cup.",
    category: "Forward",
    status: "Confirmed Last",
    date: "2026-07-05",
    source: "Yahoo Sports",
    sourceUrl: "https://sports.yahoo.com/articles/end-era-soccer-world-reacts-192904855.html",
    imageColor: "#d32f2f",
    initials: "CR"
  },
  {
    id: 2,
    headline: "Lionel Messi – Possibly His Final World Cup at 39",
    body: "Messi becomes the first player ever to appear in six World Cups. With Argentina already eliminated in the quarter-finals, this could be his farewell on the biggest stage.",
    category: "Forward",
    status: "Possible Final",
    date: "2026-07-10",
    source: "TRT World",
    sourceUrl: "https://www.trtworld.com/article/3f1ac9d2abf1",
    imageColor: "#1565c0",
    initials: "LM"
  },
  {
    id: 3,
    headline: "Luka Modrić Shares Emotional Moment with Ronaldo",
    body: "After Portugal’s Round of 16 win over Croatia, Modrić and Ronaldo embraced on the pitch. Many believe this was Modrić’s last World Cup game.",
    category: "Midfielder",
    status: "Likely Final",
    date: "2026-07-02",
    source: "Reddit r/soccer",
    sourceUrl: "https://www.reddit.com/r/soccer/comments/1um0hcz/ronaldo_and_modri%C4%87_share_a_moment_postgame",
    imageColor: "#2e7d32",
    initials: "LM"
  },
  {
    id: 4,
    headline: "Manuel Neuer – The Legendary Goalkeeper's Last Dance",
    body: "Neuer, 40, played his final World Cup match against Spain. The German captain bows out as one of the greatest goalkeepers of all time.",
    category: "Goalkeeper",
    status: "Confirmed Last",
    date: "2026-06-28",
    source: "The Times of India",
    sourceUrl: "https://timesofindia.indiatimes.com/sports/football/fifa-world-cup/end-of-an-era-from-messi-to-ronaldo-13-football-legends-who-could-be-playing-their-final-world-cup/articleshow/131458017.cms",
    imageColor: "#f9a825",
    initials: "MN"
  },
  {
    id: 5,
    headline: "Guillermo Ochoa – Mexico's Iconic Keeper Says Goodbye",
    body: "Ochoa confirmed this tournament would be his last. The 41-year-old put on a stellar performance in Mexico's group stage exit.",
    category: "Goalkeeper",
    status: "Confirmed Last",
    date: "2026-06-24",
    source: "NPR",
    sourceUrl: "https://www.npr.org/2026/07/06/g-s1-132202/world-cup-retire-ronaldo-neymar-ochoa-neuer",
    imageColor: "#6a1b9a",
    initials: "GO"
  },
  {
    id: 6,
    headline: "End of an Era – 13 Legends Who Could Be Playing Their Final World Cup",
    body: "From Messi to Ronaldo, a generation of superstars may never return to the tournament. The list includes Neymar, Luis Suárez, and Sergio Busquets.",
    category: "Legend",
    status: "Multiple",
    date: "2026-07-06",
    source: "The Times of India",
    sourceUrl: "https://timesofindia.indiatimes.com/sports/football/fifa-world-cup/end-of-an-era-from-messi-to-ronaldo-13-football-legends-who-could-be-playing-their-final-world-cup/articleshow/131458017.cms",
    imageColor: "#333",
    initials: "EOE"
  },
  {
    id: 7,
    headline: "Ronaldo's International Career: From Zero Trophies to a Nation's Pride",
    body: "Before Ronaldo, Portugal had no major trophies and only 3 World Cup qualifications in 17 editions. He changed everything.",
    category: "Forward",
    status: "Legacy",
    date: "2026-07-03",
    source: "Reddit r/football",
    sourceUrl: "https://www.reddit.com/r/football/comments/zhzsms/end_of_an_era_ronaldos_last_world_cup",
    imageColor: "#c62828",
    initials: "CR"
  },
  {
    id: 8,
    headline: "FIFA Opens Performance Data for 2026 World Cup",
    body: "For the first time, FIFA has made detailed tracking data public. Analysts and fans can now explore metrics like distance covered, sprint speed, and passes.",
    category: "Legend",
    status: "Data Milestone",
    date: "2026-06-26",
    source: "Sports & Fitness Science",
    sourceUrl: "https://marcocardinale.com/2026/06/26/when-fifa-opened-the-data-how-the-world-cup-is-changing-the-way-we-understand-the-game",
    imageColor: "#0277bd",
    initials: "FIFA"
  },
  {
    id: 9,
    headline: "The Numbers Game – Records Set at 2026 World Cup",
    body: "The tournament set records for most host nations (3), most matches (104), and highest prize money. Germany and Italy remain tied with 4 titles each.",
    category: "Legend",
    status: "Stats",
    date: "2026-07-01",
    source: "Al Jazeera",
    sourceUrl: "https://www.aljazeera.com/sports/2026/6/7/world-cup-2026-in-numbers-key-statistical-goals-titles-and-age-records",
    imageColor: "#e65100",
    initials: "#’s"
  },
  {
    id: 10,
    headline: "Ronaldo vs Modrić – A Passing of the Torch",
    body: "The Round of 16 clash between Portugal and Croatia was seen as the last World Cup meeting of two titans. Ronaldo's Portugal advanced 2-1.",
    category: "Midfielder",
    status: "Match Report",
    date: "2026-07-01",
    source: "Instagram (various)",
    sourceUrl: "https://www.instagram.com/reel/DaS2ivKChru",
    imageColor: "#4e342e",
    initials: "v"
  }
];
// not sure why
// recheck this
// idk
