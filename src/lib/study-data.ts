export type JuniorLevel = {
  belt: string;
  requirements: string[];
  techniques: string[];
};

export type Question = {
  id: string;
  category: "basics" | "history" | "sparring" | "vital-points" | "junior-techniques";
  prompt: string;
  answer: string | string[];
  type?: "text" | "list" | "truefalse" | "technique-match";
  source?: "study" | "brown-black-test";
};

export const juniorLevels: JuniorLevel[] = [
  {
    belt: "White to Yellow Belt",
    requirements: ["10 Class Hours", "1 Tournament", "10 Push-Ups & Sit-Ups"],
    techniques: [
      "Fighting Stance",
      "Back Fist Strike",
      "Fighting Punch",
      "Side Kick",
      "Roundhouse Kick",
    ],
  },
  {
    belt: "Yellow to Orange Belt",
    requirements: ["10 Class Hours", "1 Tournament", "20 Push-Ups & Sit-Ups"],
    techniques: [
      "Knife Hand Strike",
      "Back Ridge Hand Strike",
      "Lead Ridge Hand Strike",
      "Front Kick",
    ],
  },
  {
    belt: "Orange to Green Belt",
    requirements: ["10 Class Hours", "1 Tournament", "30 Push-Ups & Sit-Ups"],
    techniques: [
      "Hook Kick",
      "Hook Kick-Roundhouse",
      "Jump Front Kick",
    ],
  },
  {
    belt: "Green to Blue Belt",
    requirements: ["10 Class Hours", "1 Tournament", "40 Push-Ups & Sit-Ups"],
    techniques: [
      "Jab",
      "Spinning Back Kick",
      "Crescent Kick",
      "Spinning Side Kick",
    ],
  },
  {
    belt: "Blue to 1st Degree Purple Belt",
    requirements: ["20 Class Hours", "2 Tournaments", "1 Ninja Camp", "50 Push-Ups & Sit-Ups"],
    techniques: [
      "Jump Side Kick",
      "Jump Hook Kick",
      "Turning Hook Kick",
    ],
  },
  {
    belt: "1st Degree to 2nd Degree Purple Belt",
    requirements: ["20 Class Hours", "2 Tournaments", "1 Ninja Camp", "75 Push-Ups & Sit-Ups"],
    techniques: [
      "Hook Punch",
      "Back Leg Roundhouse Kick",
      "Reverse Crescent Kick",
    ],
  },
  {
    belt: "2nd Degree to 3rd Degree Purple Belt",
    requirements: ["20 Class Hours", "2 Tournaments", "1 Ninja Camp", "100 Push-Ups & Sit-Ups"],
    techniques: [
      "Flying Side Kick",
      "Turning Jump Crescent Kick",
    ],
  },
  {
    belt: "3rd Purple to 1st Degree Red Belt",
    requirements: [
      "30 Class Hours",
      "3 Tournaments",
      "1 Ninja Camp",
      "100 Push-Ups & Sit-Ups",
      "All Junior Techniques & 10 Minutes of Kicks",
    ],
    techniques: [
      "Forward Stance",
      "Down Block",
      "Lunge Punch",
    ],
  },
  {
    belt: "1st Degree to 2nd Degree Red Belt",
    requirements: [
      "30 Class Hours",
      "3 Tournaments",
      "1 Ninja Camp",
      "100 Push-Ups & Sit-Ups",
      "All Junior Techniques & 10 Minutes of Kicks",
    ],
    techniques: [
      "Jump Spinning Back Kick",
    ],
  },
  {
    belt: "2nd Degree to 3rd Degree Red Belt",
    requirements: [
      "30 Class Hours",
      "3 Tournaments",
      "1 Ninja Camp",
      "100 Push-Ups & Sit-Ups",
      "All Junior Techniques & 10 Minutes of Kicks",
    ],
    techniques: [
      "Spinning Roundhouse Kick",
    ],
  },
];

export const vitalPoints = [
  "Top of the Head",
  "Bridge of the Nose",
  "Philtrum",
  "Clavicle",
  "Sternum",
  "Chest",
  "Floating Ribs",
  "Shin",
  "Ankle",
  "Temple",
  "Jaw or Chin",
  "Spine",
  "Back of the Knee",
  "Eye",
  "Side of the Neck",
  "Adam's Apple",
  "Windpipe or Throat",
  "Solar Plexus",
  "Abdomen or Stomach",
  "Groin",
  "Kidney",
  "Lung",
  "Heart",
  "Wrist",
  "Elbow",
  "Palm",
  "Front of the Knee",
  "Achilles Tendon",
  "Buttocks",
];

export const studyQuestions: Question[] = [
  { id: "basics-1", category: "basics", prompt: "Who was the founder of Modern-Day Karate?", answer: "Gichin Funakoshi" },
  { id: "basics-2", category: "basics", prompt: "Karate began in what country?", answer: "India" },
  { id: "basics-3", category: "basics", prompt: "Karate began in what year?", answer: "500 A.D." },
  { id: "basics-4", category: "basics", prompt: "Karate is a Japanese word that means what?", answer: "Empty Hands" },
  { id: "basics-5", category: "basics", prompt: "What is the most important aspect of your training?", answer: "Having a Good Attitude" },
  { id: "basics-6", category: "basics", prompt: "What is the most important aspect of Karate?", answer: "Conditioning" },
  { id: "basics-7", category: "basics", prompt: "Karate is divided into what three groups?", answer: ["Art", "Sport", "Self-Defense"], type: "list" },
  { id: "basics-8", category: "basics", prompt: "Karate is made up of what?", answer: ["Kicks", "Punches", "Strikes", "Blocks"], type: "list" },
  { id: "basics-9", category: "basics", prompt: "The goals of Karate are to train what?", answer: "Your Mind, Body, & Spirit" },
  { id: "basics-10", category: "basics", prompt: "What is a Kata?", answer: "A Formal Exercise" },
  { id: "basics-11", category: "basics", prompt: "Kata is a Japanese word that means what?", answer: "Form" },
  { id: "basics-12", category: "basics", prompt: "What is the style of Karate that you train in?", answer: "American Karate" },
  { id: "basics-13", category: "basics", prompt: "Who is the founder of American Karate?", answer: "Ed Parker" },
  { id: "basics-14", category: "basics", prompt: "How many levels of Black Belt are there?", answer: "10" },
  { id: "basics-15", category: "basics", prompt: "What is a Ninja?", answer: "An Invisible Assassin" },
  { id: "history-1", category: "history", prompt: "Where are the oldest written forms of unarmed combat?", answer: "The Hieroglyphics of Egypt" },
  { id: "history-2", category: "history", prompt: "Who first introduced Karate and its techniques to China?", answer: "An Indian Buddhist Monk named Bodhidharma" },
  { id: "history-3", category: "history", prompt: "What country contributed the most to the evolution of modern-day Martial Arts?", answer: "Okinawa" },
  { id: "history-4", category: "history", prompt: "Kung Fu is also known as what?", answer: "Chinese Temple Boxing" },
  { id: "history-5", category: "history", prompt: "How is Martial Arts defined?", answer: "Military, Warlike, or Fighting Arts" },
  { id: "history-6", category: "history", prompt: "What does Judo mean?", answer: "Gentle Way" },
  { id: "history-7", category: "history", prompt: "What techniques does Judo utilize?", answer: "Throwing Techniques" },
  { id: "history-8", category: "history", prompt: "Who was the founder of modern-day Judo?", answer: "Jigoro Kano" },
  { id: "history-9", category: "history", prompt: "What does Aikido mean?", answer: "The Way of Harmonizing Energy" },
  { id: "history-10", category: "history", prompt: "Who was the founder of modern-day Aikido?", answer: "Morihei Ueshiba" },
  { id: "history-11", category: "history", prompt: "What does Jeet Kune Do mean?", answer: "Way of the Intercepting Fist" },
  { id: "history-12", category: "history", prompt: "Who was the founder of Jeet Kune Do?", answer: "Bruce Lee" },
  { id: "history-13", category: "history", prompt: "Who invented the sparring safety gear?", answer: "Jhoon Rhee" },
  { id: "history-14", category: "history", prompt: "What year was the safety gear invented?", answer: "1973" },
  { id: "history-15", category: "history", prompt: "Who is the founder of Century Martial Arts?", answer: "Mike Dillard" },
  { id: "sparring-1", category: "sparring", prompt: "How wide is a sparring ring?", answer: "15'x15'" },
  { id: "sparring-2", category: "sparring", prompt: "How far apart are the starting lines for competitors?", answer: "3 feet" },
  { id: "sparring-3", category: "sparring", prompt: "What type of sparring do we do?", answer: "Point Contact Sparring" },
  { id: "sparring-4", category: "sparring", prompt: "How many referees do our sparring rings have?", answer: "Two: one Head Ref and one Judging Ref" },
  { id: "sparring-5", category: "sparring", prompt: "A Red Competitor goes on which side of the Head Referee?", answer: "The right side" },
  { id: "sparring-6", category: "sparring", prompt: "In sparring, knowing how is not as important as what?", answer: "Knowing When" },
  { id: "sparring-7", category: "sparring", prompt: "What should referees never cross?", answer: "The Invisible Line" },
  { id: "sparring-8", category: "sparring", prompt: "What are the two most important aspects of sparring?", answer: ["Timing", "Distance"], type: "list" },
  { id: "sparring-9", category: "sparring", prompt: "What are the 3 most important things a referee needs to remember?", answer: ["Safety", "Fairness", "Know the Rules"], type: "list" },
  { id: "sparring-10", category: "sparring", prompt: "Are sweeps allowed in the type of sparring we do?", answer: "No" },
  { id: "sparring-11", category: "sparring", prompt: "What should a competitor yell if they are hurt or need to fix gear?", answer: "TIME" },
  { id: "sparring-12", category: "sparring", prompt: "Can a competitor be disqualified?", answer: "Yes, for excessive contact or unsportsmanlike conduct" },
  { id: "sparring-13", category: "sparring", prompt: "Can a referee judge a family member, relative, or in-law?", answer: "No" },
  { id: "sparring-14", category: "sparring", prompt: "Can Brown and Black Belts request their own referees?", answer: "Yes, each competitor may select one Black Belt referee before the match begins" },
  { id: "sparring-15", category: "sparring", prompt: "How do you determine which team wins in team sparring?", answer: "The team with the most points at the end of all matches wins" },
];

export const trueFalseQuestions: Question[] = [
  { id: "tf-1", category: "sparring", type: "truefalse", prompt: "The two most important aspects of sparring are timing and distance.", answer: "True" },
  { id: "tf-2", category: "sparring", type: "truefalse", prompt: "The three most important things a referee needs to remember are safety, fairness, and knowing how to bow.", answer: "False" },
  { id: "tf-3", category: "sparring", type: "truefalse", prompt: "Each time a competitor makes contact to a target area in the White Belt division, it is worth One Point.", answer: "True" },
  { id: "tf-4", category: "sparring", type: "truefalse", prompt: "In the Advanced Belt division, a hand technique is one point, a kicking technique is one point, and a jump kick is two points.", answer: "False" },
  { id: "tf-5", category: "sparring", type: "truefalse", prompt: "Sweeps are allowed in the type of sparring we do.", answer: "False" },
  { id: "tf-6", category: "sparring", type: "truefalse", prompt: "If a competitor is hurt or needs to fix gear, they should yell TIME and back out of the ring making a T with their hands.", answer: "True" },
  { id: "tf-7", category: "sparring", type: "truefalse", prompt: "Referees are allowed to fix a competitor's gear or uniform.", answer: "False" },
  { id: "tf-8", category: "sparring", type: "truefalse", prompt: "Referees are NOT allowed to talk to one another during a match.", answer: "True" },
  { id: "tf-9", category: "sparring", type: "truefalse", prompt: "It is possible for a referee to be biased.", answer: "True" },
  { id: "tf-10", category: "sparring", type: "truefalse", prompt: "A referee can still call a match even if they think they can ignore the bias.", answer: "False" },
  { id: "tf-11", category: "sparring", type: "truefalse", prompt: "A competitor can ask for another referee or judge.", answer: "True" },
  { id: "tf-12", category: "sparring", type: "truefalse", prompt: "A parent can ask for another referee or judge.", answer: "True" },
  { id: "tf-13", category: "sparring", type: "truefalse", prompt: "A referee can call a match for a relative.", answer: "False" },
  { id: "tf-14", category: "sparring", type: "truefalse", prompt: "Brown and Black Belts cannot ask for their own referees.", answer: "False" },
  { id: "tf-15", category: "sparring", type: "truefalse", prompt: "A Black Belt cannot be disqualified for excessive contact.", answer: "False" },
  { id: "tf-16", category: "sparring", type: "truefalse", prompt: "In a Bye match, the first two competitors spar for first and second place, then second place stays to compete against the third person.", answer: "True" },
  { id: "tf-17", category: "sparring", type: "truefalse", prompt: "Typical team sparring times include White to Purple Belt Junior Matches at 60 seconds.", answer: "False" },
  { id: "tf-18", category: "sparring", type: "truefalse", prompt: "In Team Sparring, the team with the most points at the end of all the matches wins.", answer: "True" },
  { id: "tf-19", category: "sparring", type: "truefalse", prompt: "The number of competitors on a team typically is 5-6 competitors.", answer: "False" },
  { id: "tf-20", category: "sparring", type: "truefalse", prompt: "The first Point Contact World Karate Champions included Henry Rose as Middleweight.", answer: "False" },
  { id: "tf-21", category: "sparring", type: "truefalse", prompt: "The first Full Contact World Karate Champions included Isaias Duenas, Bill Wallace, Jeff Smith, and Joe Lewis.", answer: "True" },
  { id: "tf-22", category: "sparring", type: "truefalse", prompt: "The sparring ring is 18'x18'.", answer: "False" },
  { id: "tf-23", category: "sparring", type: "truefalse", prompt: "The starting lines for the competitors are 3 feet apart.", answer: "True" },
  { id: "tf-24", category: "sparring", type: "truefalse", prompt: "The type of sparring that we do is full contact sparring.", answer: "False" },
  { id: "tf-25", category: "sparring", type: "truefalse", prompt: "There are two referees in a sparring ring for all Juniors and for White to Purple Belt Teens and Adults.", answer: "True" },
  { id: "tf-26", category: "sparring", type: "truefalse", prompt: "A red competitor goes to the head referee's left side.", answer: "False" },
  { id: "tf-27", category: "sparring", type: "truefalse", prompt: "The white competitor wears the red sash.", answer: "False" },
  { id: "tf-28", category: "sparring", type: "truefalse", prompt: "In sparring, knowing how is not as important as knowing when.", answer: "True" },
  { id: "tf-29", category: "sparring", type: "truefalse", prompt: "Referees should never cross the invisible line.", answer: "True" },
  { id: "tf-30", category: "sparring", type: "truefalse", prompt: "Contact to the groin is a point in the Junior Divisions.", answer: "False" },
  { id: "tf-31", category: "sparring", type: "truefalse", prompt: "Contact to the groin is a point in the Teen & Adult White to Purple Belt Divisions.", answer: "True" },
  { id: "tf-32", category: "sparring", type: "truefalse", prompt: "Contact to the groin is a point in the Brown and Black Belt Divisions.", answer: "False" },
  { id: "tf-33", category: "sparring", type: "truefalse", prompt: "Fouls are not allowed in the Junior Divisions.", answer: "False" },
  { id: "tf-34", category: "sparring", type: "truefalse", prompt: "Fouls are allowed in the Teen and Adult Divisions.", answer: "False" },
  { id: "tf-35", category: "sparring", type: "truefalse", prompt: "Warnings are not allowed in ANY divisions.", answer: "True" },
  { id: "tf-36", category: "sparring", type: "truefalse", prompt: "A competitor can be disqualified for unsportsmanlike conduct.", answer: "True" },
  { id: "tf-37", category: "sparring", type: "truefalse", prompt: "A competitor cannot be disqualified for excessive contact.", answer: "False" },
  { id: "tf-38", category: "sparring", type: "truefalse", prompt: "A competitor cannot be disqualified after the match is over.", answer: "False" },
  { id: "tf-39", category: "sparring", type: "truefalse", prompt: "A competitor can still get a 2nd place award after being disqualified for excessive contact.", answer: "True" },
  { id: "tf-40", category: "sparring", type: "truefalse", prompt: "A competitor can still get a 2nd place award after being disqualified for unsportsmanlike conduct.", answer: "False" },
  { id: "tf-41", category: "sparring", type: "truefalse", prompt: "A student can be disqualified if their parent exhibits unsportsmanlike conduct.", answer: "True" },
  { id: "tf-42", category: "sparring", type: "truefalse", prompt: "It is okay for a Tournament Director to referee their family member.", answer: "False" },
  { id: "tf-43", category: "sparring", type: "truefalse", prompt: "A referee cannot call a match for their in-laws.", answer: "True" },
  { id: "tf-44", category: "sparring", type: "truefalse", prompt: "Brown and Black Belts are allowed to call their own points.", answer: "False" },
  { id: "tf-45", category: "sparring", type: "truefalse", prompt: "If a competitor does not touch gloves and say good match intentionally, it will be considered unsportsmanlike conduct.", answer: "True" },
  { id: "tf-46", category: "sparring", type: "truefalse", prompt: "Brown and Black Belt matches have three referees: one Head Referee and two corner Referees.", answer: "True" },
];

const juniorExamCards: Question[] = juniorLevels.map((level, levelIndex) => ({
  id: `junior-exam-list-${levelIndex}`,
  category: "junior-techniques",
  type: "technique-match",
  source: "brown-black-test",
  prompt: `${level.belt.toUpperCase()} TECHNIQUES`,
  answer: level.techniques,
}));

const juniorPracticeCards: Question[] = juniorLevels.flatMap((level, levelIndex) => [
  {
    id: `junior-list-${levelIndex}`,
    category: "junior-techniques",
    type: "technique-match",
    prompt: `Recite the techniques for ${level.belt}.`,
    answer: level.techniques,
  },
  ...level.techniques.map((technique, techniqueIndex) => ({
    id: `junior-reverse-${levelIndex}-${techniqueIndex}`,
    category: "junior-techniques" as const,
    prompt: `Which junior belt level includes: ${technique}?`,
    answer: level.belt,
  })),
]);

const vitalStudyCards: Question[] = [
  {
    id: "vital-all",
    category: "vital-points",
    type: "list",
    prompt: "Name as many of the 29 vital points for self-defense as you can.",
    answer: vitalPoints,
  },
  ...vitalPoints.map((point, index) => ({
    id: `vital-${index + 1}`,
    category: "vital-points" as const,
    prompt: `Vital point #${index + 1}`,
    answer: point,
  })),
];

const vitalExamCards: Question[] = vitalPoints.map((point, index) => ({
  id: `vital-exam-${index + 1}`,
  category: "vital-points",
  source: "brown-black-test",
  prompt: `Vital point #${index + 1}`,
  answer: point,
}));

export const writtenExamQuestions: Question[] = studyQuestions
  .filter((question) => question.category === "basics" || question.category === "history")
  .map((question, index) => ({
    ...question,
    id: `written-exam-${index + 1}`,
    source: "brown-black-test",
  }));

export const mockExamQuestions: Question[] = [
  ...writtenExamQuestions,
  ...vitalExamCards,
  ...juniorExamCards,
  ...trueFalseQuestions.map((question) => ({ ...question, source: "brown-black-test" as const })),
];

export const allQuestions: Question[] = [
  ...juniorPracticeCards,
  ...studyQuestions,
  ...vitalStudyCards,
  ...trueFalseQuestions,
];
