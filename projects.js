/*
  All portfolio content lives here.
  To add, remove or change a project, edit the PROJECTS list.
  Each project has a "chart" block: its type and the real data it draws.
*/

const PROFILE = {
  name: "Dana Belgibek",
  headline: "Exploring data. Finding patterns. Creating insights.",
  subtitle: "Data Science student at SDU University, passionate about analytics, statistics, machine learning and data visualization.",
  email: "belgibekdana@gmail.com",
  github: "https://github.com/danabelgibek",
  linkedin: "https://www.linkedin.com/in/dana-belgibek-6292aa1a6/"
};

const PROJECTS = [
  {
    id: "krishakz",
    color: "#4c6fbf",
    title: "Almaty Apartment Prices",
    team: "Team project. My role: data cleaning and preprocessing.",
    short: "Team project: 10,000 Krisha.kz listings. Bars: median price per m² by district.",
    tools: ["Python", "BeautifulSoup", "pandas", "seaborn", "scikit-learn"],
    tableName: "Almaty apartments",
    tableData: "10k listings",
    tableResult: "Medeu ≈ 1.5× Turksib per m²",
    chart: {
      type: "bars3d",
      unit: "thousand ₸ per m²",
      labels: ["Medeu", "Bostandyk", "Almaly", "Auezov", "Nauryzbay", "Zhetysu", "Alatau", "Turksib"],
      values: [938, 918, 840, 733, 633, 615, 603, 600]
    },
    overview: "A team analysis of the Almaty housing market based on data our team collected from Krisha.kz, the largest real estate website in Kazakhstan.",
    question: "How much do apartments cost on the secondary housing market in Almaty, and which characteristics (district, floor area, number of rooms, building year, floor) drive the price? How well can the price be predicted?",
    dataset: {
      source: "Krisha.kz, apartments for sale in Almaty, collected with our team's scraper",
      rows: "10,000 listings in the raw file; 9,129 after cleaning",
      columns: "9 (title, price, address, district, building year, rooms, floor area, floor, number of floors)",
      row: "One listing"
    },
    cleaning: "Converted prices from text to numbers, removed 189 duplicate listings, removed impossible values (for example floor 5 in a 4-floor building), kept realistic listings (price 3 mln – 1 bln ₸, area 15–300 m², 1–7 rooms) and only the 8 official districts of Almaty.",
    eda: "Median price by number of rooms and by district. Districts were compared by price per m², because flats in different districts have different sizes.",
    methods: "Linear regression as a simple baseline and a random forest, both predicting log10(price) on a 20% test set. Prices are strongly right-skewed, so a log scale was used; the random forest can capture non-linear effects such as a large flat in an expensive district.",
    findings: [
      "A square metre in Medeu (938 thousand ₸) and Bostandyk (918 thousand ₸) costs about 1.5 times more than in Turksib (600 thousand ₸), Alatau and Zhetysu.",
      "The median apartment costs 43 mln ₸.",
      "Floor area is the strongest single driver of price (correlation 0.81), followed by the number of rooms (0.59).",
      "The random forest predicts price with R² = 0.88 on log price and a typical error of about 13%, better than linear regression (R² = 0.82, about 17%)."
    ],
    image: { src: "img/krisha_price_per_m2.png", alt: "Bar chart of median price per square metre by Almaty district." },
    learned: "Working on the cleaning, I saw how much cleaning decisions affect the result: before cleaning, prices were text, some floors were impossible and almost 200 listings were duplicates. Comparing districts by price per m² gives a fairer picture than comparing total prices.",
    links: {
      github: "https://github.com/danabelgibek/krishakz",
      notebook: "https://github.com/danabelgibek/krishakz/blob/main/almaty_real_estate_eda.ipynb",
      dataset: "https://github.com/danabelgibek/krishakz/blob/main/krisha_almaty_flats.csv"
    }
  },
  {
    id: "dropout",
    color: "#e76f51",
    title: "Predicting Student Dropout",
    short: "Logistic regression on 3,630 students. Pie: graduates vs dropouts.",
    tools: ["Python", "pandas", "scikit-learn", "logistic regression"],
    tableName: "Student dropout",
    tableData: "3,630 students",
    tableResult: "Recall 0.81",
    chart: {
      type: "pie3d",
      labels: ["Graduate", "Dropout"],
      values: [2209, 1421],
      colors: ["#2a9d8f", "#e76f51"]
    },
    overview: "A model that estimates the probability that a university student will drop out, using only information known at enrolment and after the first semester.",
    question: "Can we predict whether a university student will drop out, early enough for the university to help? Which factors are linked to a higher or lower risk?",
    dataset: {
      source: "Predict Students' Dropout and Academic Success, UCI Machine Learning Repository (Polytechnic Institute of Portalegre, Portugal), CC BY 4.0",
      rows: "4,424 students in the file; 3,630 used (794 still enrolled were removed)",
      columns: "37 in the file; 14 features used (30 after dummy coding)",
      row: "One student"
    },
    cleaning: "No missing values or duplicates. Students still enrolled were removed because their outcome is not known yet. Marital status was grouped into 3 categories and course codes were replaced with course names.",
    eda: "Class balance (61% graduates, 39% dropouts) and correlations of each feature with dropout. Second-semester results were left out on purpose: they almost repeat the first semester (correlation 0.92) and come too late for early help.",
    methods: "Logistic regression with a 70/30 stratified train/test split and standardized features. The outcome is yes/no, and coefficients can be read as odds ratios, which are easy to explain to a university. Recall is the main metric, because missing a student who needs help costs more than a false alarm. I also compared three regularization strengths.",
    findings: [
      "The model finds 81% of real dropouts (346 of 426 in the test set) and is right for 89.1% of students it has not seen, with only 39 false alarms among 663 graduates.",
      "First-semester performance is the strongest signal: about 3 more passed courses lower the odds of dropping out about 4 times.",
      "Students whose tuition is up to date have about 94% lower odds of dropping out; debtors have about 3 times higher odds.",
      "These are associations, not causes."
    ],
    image: { src: "img/dropout_odds_ratios.png", alt: "Odds ratio chart of the ten strongest factors linked to dropout." },
    learned: "The choice of metric depends on the real problem: accuracy alone hides how many at-risk students are missed. I also learned to read logistic regression coefficients as odds ratios and explain them in plain words.",
    links: {
      github: "https://github.com/danabelgibek/student-dropout-prediction",
      notebook: "https://github.com/danabelgibek/student-dropout-prediction/blob/main/student_dropout_analysis.ipynb",
      dataset: "https://archive.ics.uci.edu/dataset/697"
    }
  },
  {
    id: "lastfm",
    color: "#7b61c9",
    title: "What Makes a Track Popular?",
    short: "12,035 tracks from the Last.fm API. Dots: artist audience vs track plays.",
    tools: ["Python", "Last.fm API", "statsmodels", "scikit-learn"],
    tableName: "Track popularity",
    tableData: "12,035 tracks",
    tableResult: "R² 0.71, unseen artists",
    chart: {
      type: "scatter",
      xLabel: "log artist listeners",
      yLabel: "log track plays",
      points: [[14.05,13.59],[14.39,15.11],[14.37,12.11],[13.72,11.68],[14.02,11.83],[13.59,14.44],[15.07,14.9],[15.73,12.83],[15.08,13.6],[13.67,13.56],[14.65,15.37],[14.19,13.15],[12.16,12.89],[15.57,16.05],[14.69,16.61],[14.08,13.31],[15.2,15.65],[15.0,14.83],[14.15,14.9],[13.14,12.64],[14.58,14.31],[15.24,13.72],[15.63,16.16],[12.46,12.34],[13.74,13.77],[15.59,13.42],[13.23,14.13],[14.55,16.5],[15.49,15.7],[15.1,16.19],[14.29,15.36],[15.08,15.41],[12.9,13.8],[14.29,12.62],[15.28,14.38],[15.34,15.23],[12.7,14.19],[14.13,15.0],[13.67,14.45],[12.36,12.37],[13.08,14.03],[15.91,17.28],[14.94,12.96],[15.01,14.24],[13.27,12.91],[15.72,15.35],[13.2,13.17],[13.04,11.81],[14.6,13.48],[15.0,14.59],[14.92,14.36],[13.38,12.15],[15.08,12.53],[15.6,15.11],[14.32,13.14],[12.68,12.51],[14.92,14.1],[15.22,14.76],[15.1,13.28],[15.36,14.15],[12.6,12.21],[13.12,11.95],[14.28,14.26],[15.75,16.56],[14.05,14.58],[14.37,14.74],[14.05,13.33],[15.49,16.66],[15.29,14.29],[15.57,15.2],[15.25,14.88],[11.18,11.89],[14.58,14.93],[15.32,15.05],[15.68,14.52],[14.71,12.17],[14.9,14.18],[14.58,14.4],[12.33,13.14],[15.6,14.92],[14.17,15.22],[13.77,12.86],[13.49,14.18],[15.77,14.41],[14.5,13.21],[15.28,14.85],[15.34,14.83],[15.79,16.37],[15.72,15.73],[14.38,14.89],[14.55,15.29],[14.1,15.17],[14.1,14.83],[13.19,12.55],[13.13,12.82],[14.93,17.32],[15.3,16.18],[15.3,14.78],[13.84,14.89],[14.15,12.17],[13.75,12.44],[13.94,13.07],[15.78,15.53],[14.71,14.38],[14.55,13.95],[13.23,12.85],[13.61,12.1],[14.1,14.6],[12.28,13.23],[14.88,17.08],[13.92,12.61],[14.55,15.07],[14.29,13.5],[15.81,15.92],[14.05,14.19],[15.63,15.86],[13.74,15.08],[14.28,14.44],[14.66,14.89],[15.68,14.36],[15.19,13.23],[15.51,15.44],[11.84,12.39],[15.49,16.75],[15.55,17.01],[13.65,14.27],[14.22,12.43],[14.45,15.68],[14.36,15.43],[15.04,14.77],[15.63,15.39],[15.47,15.33],[15.59,15.92],[12.35,12.55],[15.7,14.15],[14.07,14.64],[13.33,14.8],[13.91,14.34],[15.47,13.87],[15.5,16.15],[14.07,11.66],[12.96,14.24],[14.83,14.31],[12.43,11.78],[12.28,11.72],[15.6,15.32],[15.91,16.91],[13.85,13.31],[13.66,12.85],[14.22,14.39],[13.75,13.04],[14.18,14.67],[15.42,15.01],[13.18,13.34],[14.05,15.28],[12.98,13.1],[14.69,14.38],[13.67,12.7],[13.49,15.26],[13.92,13.23]]
    },
    overview: "An end-to-end project: data collection through the Last.fm API with my own scraper, cleaning, regression modelling, diagnostics and honest validation.",
    question: "Which characteristics of a song and its artist predict how many times a track is played on Last.fm?",
    dataset: {
      source: "Collected by me through the Last.fm API with a resumable, rate-limited scraper",
      rows: "12,035 tracks",
      columns: "27",
      row: "One track"
    },
    cleaning: "Removed features with too many missing values, filled missing durations with the training median and log-transformed skewed variables.",
    eda: "Play counts are strongly right-skewed, so the model uses log(1 + play count). The scatter plot shows that tracks by artists with a bigger audience are played more (correlation 0.64 on the log scale).",
    methods: "Linear regression (OLS) with diagnostics: VIF for multicollinearity and the Breusch–Pagan test. I split the data by artist instead of at random, because a random split puts songs by the same artist in both sets and lets the model recognise artists.",
    findings: [
      "The model explains 71% of the variation in plays (test R² = 0.71) for artists it has never seen.",
      "A random split would have inflated the score to R² = 0.75; the artist-level split gives the honest number.",
      "Multicollinearity was reduced from a maximum VIF of 70.6 to 6.4.",
      "The artist's audience, user tags and whether the track is on an album matter far more than the song title or its length."
    ],
    image: { src: "img/lastfm_coefficients.png", alt: "Coefficient chart of the final regression model." },
    learned: "A result is only as good as the evaluation behind it: finding the data leakage taught me more than any single metric. I also learned to check model assumptions with formal diagnostics.",
    links: {
      github: "https://github.com/danabelgibek/lastfm-track-popularity",
      notebook: "https://github.com/danabelgibek/lastfm-track-popularity/blob/main/analysis.ipynb",
      dataset: "https://github.com/danabelgibek/lastfm-track-popularity/blob/main/lastfm_tracks_public.csv"
    }
  },
  {
    id: "cruise",
    color: "#2a9d8f",
    title: "Cruise Market Analysis",
    team: "Team project. My role: feature engineering: date features (month, day of week, weekend flag, season, cyclic month encoding), price per night and price segments.",
    short: "Team project: 5,053 cruise offers. Line: median price per night by month.",
    tools: ["Python", "BeautifulSoup", "pandas", "seaborn", "Tableau"],
    tableName: "Cruise market",
    tableData: "5,053 cruises",
    tableResult: "Summer nights cost most",
    chart: {
      type: "line",
      unit: "€ per night (median)",
      labels: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
      values: [102, 105, 118, 111, 106, 120, 130, 124, 120, 113, 100, 113]
    },
    overview: "Our team collected cruise offers from center.cruises, cleaned and translated them, created new features and explored how prices differ across the market, with a Tableau dashboard. My price segments: Budget (under €100 per night), Mid-range (€100–250) and Luxury (above €250).",
    question: "How do cruise prices differ between companies, seasons and regions, and how does trip length relate to price?",
    dataset: {
      source: "center.cruises (sea cruises), collected with our team's scraper",
      rows: "5,053 cruise offers from 9 companies, departures April 2026 – April 2027",
      columns: "32",
      row: "One cruise offer"
    },
    cleaning: "Dates converted from Russian text, prices and durations converted to numbers, cruise names translated to English.",
    eda: "Distributions, comparisons by company, season and region, correlations and hypothesis tests.",
    methods: "Feature engineering, exploratory analysis and a Tableau dashboard. Price per night makes cruises of different lengths comparable: a 10-night cruise for €500 is cheaper per night than a 2-night cruise for €200. Cyclic month features tell a model that December and January are close in time, not 11 months apart.",
    findings: [
      "Results below are for cruises under €1,000 only (4,914 offers).",
      "The median cruise costs €705 for 7 nights, about €113 per night.",
      "MSC Yacht Club costs about €286 per night, almost 3 times more than regular MSC Cruises (about €103).",
      "Summer nights are the most expensive (about €124) and winter nights the cheapest (about €106)."
    ],
    limitations: [
      "Prices of €1,000 and more were parsed incorrectly: the code read only the digits before the space in prices like \"1 299 €\". Cruises from €1,000 to €10,999 were lost and 139 very expensive cruises got wrong prices, so the analysis is reliable only for cruises under €1,000.",
      "Machine learning results are not shown, because some features were calculated from the price on the whole dataset, including the test set (data leakage)."
    ],
    image: null,
    learned: "How to turn raw columns into features that carry business meaning, such as seasons, weekend departures and price per night. Looking back at the project, I also learned to check the range of every variable right after parsing: a maximum price of exactly €999 was the sign of a parsing error.",
    links: {
      github: "https://github.com/danabelgibek/cruise-market-analysis",
      notebook: "https://github.com/danabelgibek/cruise-market-analysis/tree/main/notebooks",
      dataset: "https://github.com/danabelgibek/cruise-market-analysis/tree/main/data"
    }
  },
  {
    id: "volleyball",
    color: "#e9c46a",
    title: "Volleyball Competition Database",
    team: "Team project. My role: the relational schema (ER diagram) and normalization from 1NF to 3NF.",
    short: "A 12-table PostgreSQL database in 3NF with 30 queries.",
    tools: ["PostgreSQL", "SQL", "ER modelling"],
    tableName: "Volleyball DB",
    tableData: "12 tables",
    tableResult: "3NF, 30 queries",
    chart: {
      type: "er",
      tables: ["Tournament", "Match", "Team", "Player", "Referee", "Venue"]
    },
    overview: "A team project: design and implementation of a database for tournaments, venues, teams, coaches, players, referees, matches, set scores and sponsorships.",
    question: "How should competition data be stored so that it stays consistent and is easy to query?",
    dataset: {
      source: "Sample data written for the project",
      rows: "100 rows per table (20 in the Position lookup table)",
      columns: "12 tables",
      row: "Depends on the table, for example one match or one player"
    },
    cleaning: "Not applicable: the data was designed to satisfy all constraints.",
    eda: "30 analytical queries: JOINs, aggregations, correlated and nested subqueries.",
    methods: "ER diagram, normalization from 1NF to 3NF, primary and foreign keys, CHECK and UNIQUE constraints.",
    findings: [
      "A normalized 12-table schema; all scripts run in PostgreSQL in order: create tables, insert data, run queries."
    ],
    image: { src: "img/volleyball_erd.png", alt: "Entity-relationship diagram of the volleyball database." },
    learned: "How normalization prevents duplicated and inconsistent data, and how keys and constraints protect a database from wrong values.",
    links: {
      github: "https://github.com/danabelgibek/volleyball-database",
      notebook: "https://github.com/danabelgibek/volleyball-database/blob/main/03_queries.sql",
      dataset: "https://github.com/danabelgibek/volleyball-database/blob/main/02_insert_data.sql"
    }
  },
  {
    id: "mama",
    color: "#6a994e",
    title: "Mama Care (Buildathon)",
    team: "Team project. The idea of the app was mine; we built it together as a team.",
    short: "Team project at Women Who AI x Lovable Buildathon, Almaty. A companion app for mothers; the idea was mine.",
    tools: ["Lovable", "AI-assisted development"],
    tableName: "Mama Care",
    tableData: "Buildathon",
    tableResult: "Live app",
    chart: { type: "phone" },
    overview: "A digital companion for mothers that brings health tracking, self-care and personal support into one place, including Jaqynym, a companion that gives tailored recommendations. Built by our team at the Women Who AI x Lovable Buildathon in Almaty (November 2026); the idea of the app was mine.",
    question: "How can one app make everyday care easier for mothers, for both physical health and emotional well-being?",
    dataset: null,
    cleaning: null,
    eda: null,
    methods: "Product design and AI-assisted development in Lovable.",
    findings: [
      "A working app with four parts: an overview dashboard, health tracking, self-care and the Jaqynym companion."
    ],
    image: { src: "img/mama_overview.png", alt: "Screenshot of the Mama Care overview screen." },
    learned: "How to turn my own idea into a working product together with a team in one day.",
    links: {
      github: "https://github.com/danabelgibek/mama",
      live: "https://mama-care-app.lovable.app"
    }
  }
];
