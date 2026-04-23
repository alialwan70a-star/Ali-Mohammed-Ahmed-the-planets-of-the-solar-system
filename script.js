
// ---- Planet Data (Arrays and Objects from Week 5 & 6) ----
    var planets = [
      {
        name: "Mercury",
        symbol: "☿",
        description: "Mercury is the smallest planet and the closest to the Sun. It has no atmosphere.",
        diameter: "4,879 km",
        distance: "57.9 million km",
        moons: "0",
        dayLength: "59 Earth days",
        yearLength: "88 Earth days"
      },
      {
        name: "Venus",
        symbol: "♀",
        description: "Venus is the hottest planet due to its thick atmosphere of carbon dioxide and sulfuric acid clouds.",
        diameter: "12,104 km",
        distance: "108.2 million km",
        moons: "0",
        dayLength: "243 Earth days",
        yearLength: "225 Earth days"
      },
      {
        name: "Earth",
        symbol: "🌍",
        description: "Earth is the only known planet with life. It has liquid water, a breathable atmosphere, and a protective magnetic field.",
        diameter: "12,742 km",
        distance: "149.6 million km",
        moons: "1",
        dayLength: "24 hours",
        yearLength: "365 days"
      },
      {
        name: "Mars",
        symbol: "♂",
        description: "Mars is called the Red Planet because of its iron oxide surface. It has the tallest volcano in the solar system.",
        diameter: "6,779 km",
        distance: "227.9 million km",
        moons: "2",
        dayLength: "24.6 hours",
        yearLength: "687 Earth days"
      },
      {
        name: "Jupiter",
        symbol: "♃",
        description: "Jupiter is the largest planet. Its Great Red Spot is a storm that has lasted for hundreds of years.",
        diameter: "139,820 km",
        distance: "778.5 million km",
        moons: "95",
        dayLength: "10 hours",
        yearLength: "12 Earth years"
      },
      {
        name: "Saturn",
        symbol: "♄",
        description: "Saturn is famous for its beautiful ring system made of ice and rock. It is the least dense planet.",
        diameter: "116,460 km",
        distance: "1.43 billion km",
        moons: "146",
        dayLength: "10.7 hours",
        yearLength: "29 Earth years"
      },
      {
        name: "Uranus",
        symbol: "⛢",
        description: "Uranus rotates on its side with an axial tilt of 98 degrees. It is an ice giant with a blue-green color.",
        diameter: "50,724 km",
        distance: "2.87 billion km",
        moons: "28",
        dayLength: "17.2 hours",
        yearLength: "84 Earth years"
      },
      {
        name: "Neptune",
        symbol: "♆",
        description: "Neptune is the farthest planet from the Sun. It has the strongest winds in the solar system.",
        diameter: "49,244 km",
        distance: "4.5 billion km",
        moons: "16",
        dayLength: "16.1 hours",
        yearLength: "165 Earth years"
      }
    ];

    // ---- Random Facts Array ----
    var facts = [
      "The Sun makes up 99.86% of the total mass of the Solar System.",
      "A day on Venus is longer than a year on Venus.",
      "Jupiter has a storm called the Great Red Spot that is larger than Earth.",
      "Saturn's rings are made of billions of pieces of ice and rock.",
      "Mars has the tallest volcano in the Solar System: Olympus Mons.",
      "Mercury has no atmosphere, so temperatures swing from -180°C to 430°C.",
      "Uranus rotates on its side, making its seasons very unusual.",
      "Neptune has winds of up to 2,100 km/h, the fastest in the Solar System.",
      "Earth is the only planet not named after a god or goddess in Roman mythology.",
      "There are 8 planets in our Solar System."
    ];

    // ---- Quiz Data ----
    var quizQuestions = [
      {
        question: "Which is the largest planet in the Solar System?",
        options: ["Saturn", "Jupiter", "Uranus", "Neptune"],
        answer: "Jupiter"
      },
      {
        question: "How many moons does Earth have?",
        options: ["0", "1", "2", "3"],
        answer: "1"
      },
      {
        question: "Which planet is known as the Red Planet?",
        options: ["Venus", "Mercury", "Mars", "Jupiter"],
        answer: "Mars"
      },
      {
        question: "Which planet has the most moons?",
        options: ["Jupiter", "Uranus", "Saturn", "Neptune"],
        answer: "Saturn"
      },
      {
        question: "Which planet is closest to the Sun?",
        options: ["Venus", "Earth", "Mercury", "Mars"],
        answer: "Mercury"
      },
      {
        question: "Which planet is farthest from the Sun?",
        options: ["Uranus", "Neptune", "Saturn", "Jupiter"],
        answer: "Neptune"
      },
      {
        question: "Which planet has a ring system visible from Earth?",
        options: ["Jupiter", "Mars", "Saturn", "Venus"],
        answer: "Saturn"
      },
      {
        question: "On which planet is a day longer than a year?",
        options: ["Mercury", "Mars", "Venus", "Neptune"],
        answer: "Venus"
      }
    ];

    // ---- Quiz State Variables ----
    var currentQuestion = 0;
    var score = 0;
    var totalAnswered = 0;
    var quizStarted = false;

    // ---- Show Planet Function (DOM Manipulation from Week 8) ----
    function showPlanet(index) {
      var planet = planets[index];

      document.getElementById("planet-symbol").innerHTML = planet.symbol;
      document.getElementById("planet-name").innerHTML = planet.name;
      document.getElementById("planet-description").innerHTML = planet.description;

      var tableHTML = "<table border='1'>";
      tableHTML += "<tr><th>Property</th><th>Value</th></tr>";
      tableHTML += "<tr><td>Diameter</td><td>" + planet.diameter + "</td></tr>";
      tableHTML += "<tr><td>Distance from Sun</td><td>" + planet.distance + "</td></tr>";
      tableHTML += "<tr><td>Number of Moons</td><td>" + planet.moons + "</td></tr>";
      tableHTML += "<tr><td>Length of Day</td><td>" + planet.dayLength + "</td></tr>";
      tableHTML += "<tr><td>Length of Year</td><td>" + planet.yearLength + "</td></tr>";
      tableHTML += "</table>";

      document.getElementById("planet-table").innerHTML = tableHTML;
    }

    // ---- Random Fact Function (Math Object from Week 7) ----
    function showFact() {
      var randomIndex = Math.floor(Math.random() * facts.length);
      document.getElementById("fact-text").innerHTML = facts[randomIndex];
    }

    // ---- Quiz Functions ----
    function startQuiz() {
      currentQuestion = 0;
      score = 0;
      totalAnswered = 0;
      quizStarted = true;
      document.getElementById("quiz-result").innerHTML = "";
      document.getElementById("quiz-score").innerHTML = "Score: 0 / 0";
      showQuestion();
    }

    function showQuestion() {
      if (currentQuestion < quizQuestions.length) {
        var q = quizQuestions[currentQuestion];
        document.getElementById("quiz-question").innerHTML = "Question " + (currentQuestion + 1) + " of " + quizQuestions.length + ": " + q.question;

        var optionsHTML = "";
        for (var i = 0; i < q.options.length; i++) {
          optionsHTML += "<button class='btn' onclick=\"checkAnswer('" + q.options[i] + "')\">" + q.options[i] + "</button> ";
        }
        document.getElementById("quiz-options").innerHTML = optionsHTML;
      } else {
        document.getElementById("quiz-question").innerHTML = "Quiz complete!";
        document.getElementById("quiz-options").innerHTML = "";

        if (score === quizQuestions.length) {
          document.getElementById("quiz-result").innerHTML = "Perfect score! Excellent work!";
          document.getElementById("quiz-result").style.color = "#00cc66";
        } else if (score >= quizQuestions.length / 2) {
          document.getElementById("quiz-result").innerHTML = "Good job! You know your planets.";
          document.getElementById("quiz-result").style.color = "#f0c040";
        } else {
          document.getElementById("quiz-result").innerHTML = "Keep studying! Try again.";
          document.getElementById("quiz-result").style.color = "#cc4444";
        }
      }
    }

    function checkAnswer(selected) {
      var correct = quizQuestions[currentQuestion].answer;
      totalAnswered = totalAnswered + 1;

      if (selected === correct) {
        score = score + 1;
        document.getElementById("quiz-result").innerHTML = "Correct!";
        document.getElementById("quiz-result").style.color = "#00cc66";
      } else {
        document.getElementById("quiz-result").innerHTML = "Wrong! The answer was: " + correct;
        document.getElementById("quiz-result").style.color = "#cc4444";
      }

      document.getElementById("quiz-score").innerHTML = "Score: " + score + " / " + totalAnswered;
      currentQuestion = currentQuestion + 1;
      showQuestion();
    }