const quizData = [
  {
    question: "Who is Robert Downey Jr. playing in Avengers: Doomsday?",
    a: "Iron Man",
    b: "Doctor Doom",
    c: "Kang the Conqueror",
    d: "Galactus",
    correct: "b",
  },
  {
    question: "What is Doctor Doom's real name?",
    a: "Victor von Doom",
    b: "Victor Strange",
    c: "Victor Maximoff",
    d: "Victor Richards",
    correct: "a",
  },
  {
    question: "Which fictional country does Doctor Doom rule?",
    a: "Wakanda",
    b: "Genosha",
    c: "Latveria",
    d: "Sokovia",
    correct: "c",
  },
  {
    question: "Who is Doctor Doom's greatest intellectual rival?",
    a: "Tony Stark",
    b: "Reed Richards",
    c: "Bruce Banner",
    d: "Charles Xavier",
    correct: "b",
  },
  {
    question: "Which team is known as Marvel's First Family?",
    a: "The X-Men",
    b: "The Guardians of the Galaxy",
    c: "The Fantastic Four",
    d: "The Defenders",
    correct: "c",
  },
  {
    question:
      "Which Fantastic Four character is also known as Mister Fantastic?",
    a: "Ben Grimm",
    b: "Johnny Storm",
    c: "Reed Richards",
    d: "Victor von Doom",
    correct: "c",
  },
  {
    question:
      "Which film officially introduced the new Fantastic Four team to the MCU?",
    a: "Deadpool & Wolverine",
    b: "The Fantastic Four: First Steps",
    c: "Doctor Strange in the Multiverse of Madness",
    d: "Avengers: Endgame",
    correct: "b",
  },
  {
    question:
      "Which villain's multiversal storyline was originally connected to Avengers: Doomsday?",
    a: "Thanos",
    b: "Ultron",
    c: "Kang the Conqueror",
    d: "Ego",
    correct: "c",
  },
  {
    question:
      "What major concept connects the X-Men, Fantastic Four, and Avengers in Marvel Comics?",
    a: "The multiverse",
    b: "The Ten Rings",
    c: "The Quantum Realm only",
    d: "The Darkhold",
    correct: "a",
  },
  {
    question:
      "Which comic-book event is strongly associated with Doctor Doom ruling a patchwork reality called Battleworld?",
    a: "Civil War",
    b: "Secret Wars",
    c: "House of M",
    d: "Age of Apocalypse",
    correct: "b",
  },
  {
    question:
      "What is the name of the cosmic being whose power is connected to Battleworld in Secret Wars?",
    a: "The Beyonder",
    b: "The Watcher",
    c: "The Living Tribunal",
    d: "Eternity",
    correct: "a",
  },
  {
    question:
      "Which group is expected to represent the classic mutant legacy in Doomsday?",
    a: "The original X-Men",
    b: "The Runaways",
    c: "The Inhumans",
    d: "The Eternals",
    correct: "a",
  },
  {
    question:
      "Which MCU film most directly established the current multiverse storyline?",
    a: "Spider-Man: No Way Home",
    b: "Black Panther",
    c: "Iron Man 2",
    d: "Captain Marvel",
    correct: "a",
  },
  {
    question:
      "What happened to half of all life in the universe before the events of Avengers: Endgame?",
    a: "It was trapped in the Quantum Realm",
    b: "It was erased by the Infinity Stones",
    c: "It became Skrulls",
    d: "It moved to another timeline voluntarily",
    correct: "b",
  },
  {
    question:
      "Which Avengers film is Avengers: Doomsday expected to follow as the next major Avengers event?",
    a: "Avengers: Age of Ultron",
    b: "Avengers: Infinity War",
    c: "Avengers: Endgame",
    d: "The Avengers",
    correct: "c",
  },
  {
    question:
      "Who directed Avengers: Infinity War, Avengers: Endgame, and Avengers: Doomsday?",
    a: "Jon Favreau",
    b: "James Gunn",
    c: "Anthony and Joe Russo",
    d: "Ryan Coogler",
    correct: "c",
  },
  {
    question:
      "Which character is Doctor Doom's most famous enemy in the Fantastic Four mythology?",
    a: "Reed Richards",
    b: "Peter Parker",
    c: "Steve Rogers",
    d: "Matt Murdock",
    correct: "a",
  },
  {
    question:
      "What is the official release date for Avengers: Doomsday in the United States?",
    a: "May 1, 2026",
    b: "December 18, 2026",
    c: "May 7, 2027",
    d: "December 17, 2027",
    correct: "b",
  },
  {
    question:
      "Which future Marvel film is expected to continue the multiverse saga after Avengers: Doomsday?",
    a: "Avengers: Secret Wars",
    b: "Avengers: Kang Dynasty",
    c: "Young Avengers",
    d: "World War Hulk",
    correct: "a",
  },
  {
    question:
      "What makes Doctor Doom especially dangerous compared with many Marvel villains?",
    a: "He combines advanced technology, scientific genius, magic, and political power",
    b: "He can only fight using the Infinity Gauntlet",
    c: "He has no connection to the multiverse",
    d: "He is secretly an ordinary human with no powers",
    correct: "a",
  },
  // you can add more quiz here
];
const totalMarks = quizData.length;
let obtainedMarks = 0;
let currIdx = 0;
let head = document.querySelector("h2");
let hideShow = document.querySelector(".none");
let radioContainer = document.querySelector(".radio-container");
let container = document.querySelector(".container");

let A = document.querySelector("#A");
let B = document.querySelector("#B");
let C = document.querySelector("#C");
let D = document.querySelector("#D");

let form = document.querySelector("form");
let currQuiz = quizData[currIdx];

const showData = () => {
  hideShow.style.display = "block";
  head.innerText = currQuiz.question;
  A.innerText = currQuiz.a;
  B.innerText = currQuiz.b;
  C.innerText = currQuiz.c;
  D.innerText = currQuiz.d;
};

showData();

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const selected = form.querySelector("input[name='answer']:checked");
  if (selected) {
    const givenAnswer = selected.id;
    if (givenAnswer == currQuiz.correct) {
      obtainedMarks += 1;
    } else {
      container.style.backgroundColor = "red";
      setTimeout(() => {
        container.style.backgroundColor = "white";
      }, 500);
    }
    form.reset();
    hideShow.style.display = "none";
    currIdx++;
    if (quizData.length <= currIdx) {
      head.innerText = `You obtained ${obtainedMarks} out of ${totalMarks}`;
      radioContainer.style.justifyContent = "center";
    } else {
      currQuiz = quizData[currIdx];
      showData();
    }
  } else {
    alert("please select an option");
  }
});
