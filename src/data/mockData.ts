// Mock data for genre prediction tool

export const GENRE_CO_OCCURRENCE = [
  { genre: "Drama", Drama: 100, Comedy: 45, Thriller: 38, Romance: 42, Action: 22, Crime: 35, SciFi: 15, Horror: 18 },
  { genre: "Comedy", Drama: 45, Comedy: 100, Thriller: 12, Romance: 38, Action: 25, Crime: 15, SciFi: 20, Horror: 8 },
  { genre: "Thriller", Drama: 38, Comedy: 12, Thriller: 100, Romance: 15, Action: 58, Crime: 62, SciFi: 25, Horror: 35 },
  { genre: "Romance", Drama: 42, Comedy: 38, Thriller: 15, Romance: 100, Action: 18, Crime: 12, SciFi: 10, Horror: 5 },
  { genre: "Action", Drama: 22, Comedy: 25, Thriller: 58, Romance: 18, Action: 100, Crime: 48, SciFi: 42, Horror: 22 },
  { genre: "Crime", Drama: 35, Comedy: 15, Thriller: 62, Romance: 12, Action: 48, Crime: 100, SciFi: 15, Horror: 28 },
  { genre: "SciFi", Drama: 15, Comedy: 20, Thriller: 25, Romance: 10, Action: 42, Crime: 15, SciFi: 100, Horror: 18 },
  { genre: "Horror", Drama: 18, Comedy: 8, Thriller: 35, Romance: 5, Action: 22, Crime: 28, SciFi: 18, Horror: 100 },
];

export const EXAMPLE_DIALOGUES = {
  comedyRomance: `SARAH: I can't believe you thought that was a good idea.
MIKE: What? It was romantic!
SARAH: You literally set the restaurant on fire.
MIKE: Accidentally! The candles were too close to the—
SARAH: (laughing despite herself) You're impossible.
MIKE: But you love me anyway?
SARAH: Unfortunately, yes. I've been thinking about this for months, and I can't imagine my life without you. You make me a better person, and I want to spend the rest of my days making you happy. Please say yes.`,

  crimeThriller: `DETECTIVE: Where were you on the night of the 15th?
SUSPECT: I already told you. Home. Alone.
DETECTIVE: Your phone records say otherwise.
SUSPECT: (pause) What do you want from me?
DETECTIVE: The truth. For once.
SUSPECT: You can't handle the truth.
DETECTIVE: Try me.
SUSPECT: I killed him. He was coming after me. I had no choice. The man was dangerous and he threatened my family. I did what I had to do to protect them. Now I'm running from the law, but I don't regret it.`,

  scifiAction: `COMMANDER: We have incoming!
PILOT: How many?
COMMANDER: Too many. We need to get to the evacuation pods now!
PILOT: What about the civilians?
COMMANDER: We'll come back for them. That's an order.
PILOT: I'm not leaving them behind.
COMMANDER: You'll die trying to save them!
PILOT: Then I die. Launch sequence initiated.
COMMANDER: The spaceship is approaching. We need to activate the shields now! Captain, we're detecting an unknown vessel on an intercept course. Their weapons are charging. If we don't act immediately, we'll be destroyed. All hands to battle stations!`,
};

export const BASELINE_COMPARISON = [
  { model: "Genre-prior baseline", microF1: 0.42, macroF1: 0.18, notes: "Always predicts most frequent genres" },
  { model: "Naive Bayes", microF1: 0.51, macroF1: 0.28, notes: "Strong independence assumption hurts overlap" },
  { model: "Random Forest", microF1: 0.58, macroF1: 0.34, notes: "Overfits on rare genres" },
  { model: "One-vs-Rest Logistic Regression", microF1: 0.64, macroF1: 0.42, notes: "Best balance, interpretable weights" },
];

export const GENRE_METRICS = [
  { genre: "Drama", prAuc: 0.72, support: 387 },
  { genre: "Comedy", prAuc: 0.68, support: 245 },
  { genre: "Thriller", prAuc: 0.61, support: 198 },
  { genre: "Romance", prAuc: 0.59, support: 156 },
  { genre: "Action", prAuc: 0.58, support: 142 },
  { genre: "Crime", prAuc: 0.55, support: 128 },
  { genre: "SciFi", prAuc: 0.48, support: 87 },
  { genre: "Horror", prAuc: 0.45, support: 72 },
];

export const MOCK_PREDICTION = {
  genres: [
    { name: "Comedy", probability: 0.78, confidence: "High", aboveThreshold: true },
    { name: "Romance", probability: 0.62, confidence: "Medium", aboveThreshold: true },
    { name: "Drama", probability: 0.45, confidence: "Medium", aboveThreshold: false },
    { name: "Thriller", probability: 0.12, confidence: "Low", aboveThreshold: false },
    { name: "Action", probability: 0.08, confidence: "Low", aboveThreshold: false },
  ],
  explanations: {
    Comedy: {
      positive: [
        { phrase: "laughing despite", weight: 0.89 },
        { phrase: "impossible", weight: 0.72 },
        { phrase: "can't believe", weight: 0.68 },
        { phrase: "good idea", weight: 0.54 },
      ],
      negative: [
        { phrase: "unfortunately", weight: -0.31 },
      ],
    },
    Romance: {
      positive: [
        { phrase: "love me", weight: 0.91 },
        { phrase: "romantic", weight: 0.85 },
        { phrase: "anyway", weight: 0.43 },
      ],
      negative: [
        { phrase: "set fire", weight: -0.28 },
      ],
    },
    Drama: {
      positive: [
        { phrase: "despite herself", weight: 0.52 },
        { phrase: "unfortunately yes", weight: 0.41 },
      ],
      negative: [
        { phrase: "laughing", weight: -0.67 },
        { phrase: "impossible", weight: -0.54 },
      ],
    },
  },
  similarMovies: [
    { title: "When Harry Met Sally", genres: ["Comedy", "Romance"], similarity: 0.87 },
    { title: "Crazy, Stupid, Love", genres: ["Comedy", "Romance", "Drama"], similarity: 0.82 },
    { title: "The Proposal", genres: ["Comedy", "Romance"], similarity: 0.78 },
  ],
};

export const FAILURE_CASES = [
  {
    title: "Action/Thriller Collapse",
    trueGenres: ["Action", "Thriller"],
    predictedGenres: ["Action"],
    diagnosis: "Shared high-intensity language (e.g., 'run', 'hurry', 'danger') makes separation difficult. Both genres use imperatives and urgency markers at similar rates.",
  },
  {
    title: "Drama Over-prediction",
    trueGenres: ["Comedy"],
    predictedGenres: ["Comedy", "Drama"],
    diagnosis: "Emotional vocabulary ('love', 'unfortunately', 'despite') triggers Drama even in light-hearted contexts. Model conflates sentiment with genre.",
  },
  {
    title: "Sci-Fi Under-prediction",
    trueGenres: ["SciFi", "Action"],
    predictedGenres: ["Action"],
    diagnosis: "Technical jargon ('evacuation pods', 'launch sequence') too sparse in training data. Model defaults to more common Action label.",
  },
];

export const DATASET_STATS = {
  movies: 617,
  characters: 2847,
  utterances: 304182,
  genres: 18,
};

export const LABEL_FREQUENCY = [
  { genre: "Drama", count: 387 },
  { genre: "Comedy", count: 245 },
  { genre: "Thriller", count: 198 },
  { genre: "Romance", count: 156 },
  { genre: "Action", count: 142 },
  { genre: "Crime", count: 128 },
  { genre: "SciFi", count: 87 },
  { genre: "Horror", count: 72 },
  { genre: "Mystery", count: 58 },
  { genre: "Fantasy", count: 45 },
];
