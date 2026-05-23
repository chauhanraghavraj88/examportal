const questions = [

    {
        question: "Which language is used for web development?",

        options: [
            "Java",
            "Python",
            "JavaScript",
            "All"
        ],

        answer: "All"
    },

    {
        question: "HTML stands for?",

        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks Text",
            "None"
        ],

        answer: "Hyper Text Markup Language"
    },

    {
        question: "Which company developed Java?",

        options: [
            "Google",
            "Sun Microsystems",
            "IBM",
            "Apple"
        ],

        answer: "Sun Microsystems"
    },

    {
        question: "CSS is used for?",

        options: [
            "Styling",
            "Database",
            "Backend",
            "Server"
        ],

        answer: "Styling"
    },
        {
        question: "What is the size of int in java?",

        options: [
            "1 byte",
            "2 byte",
            "4 byte",
            "8 byte"
        ],

        answer: "4 byte"
    }

];

let currentQuestion = 0;

let userAnswers = [];

let timer;

let timeLeft = 300;

let currentUser = "";

let studentRoll = "";

let studentEmail = "";

let finalScore = 0;


// Register Function
function register() {

    const name =
        document.getElementById("regName").value;

    const roll =
        document.getElementById("regRoll").value;

    const email =
        document.getElementById("regEmail").value;

    const password =
        document.getElementById("regPassword").value;


    if (!name || !roll || !email || !password) {

        alert("Please fill all fields");

        return;
    }

    const user = {
        name,
        roll,
        email,
        password
    };

    localStorage.setItem(
        "user",
        JSON.stringify(user)
    );

    alert("Registration Successful");

    showLogin();
}


// Login Function
function login() {

    const email =
        document.getElementById("loginEmail").value;

    const password =
        document.getElementById("loginPassword").value;

    const storedUser =
        JSON.parse(localStorage.getItem("user"));

    if (
        storedUser &&
        storedUser.email === email &&
        storedUser.password === password
    ) {

        currentUser =
            storedUser.name;

        studentRoll =
            storedUser.roll;

        studentEmail =
            storedUser.email;

        document.getElementById("welcome")
            .innerText =
            "Welcome, " + currentUser;

        document.getElementById("resultUser")
            .innerText =
            currentUser;

        document.getElementById("loginPage")
            .classList.add("hidden");

        document.getElementById("examPage")
            .classList.remove("hidden");

        loadQuestion();

        startTimer();

    } else {

        alert("Invalid Credentials");

    }
}


// Show Login
function showLogin() {

    document.getElementById("registerPage")
        .classList.add("hidden");

    document.getElementById("loginPage")
        .classList.remove("hidden");
}


// Show Register
function showRegister() {

    document.getElementById("loginPage")
        .classList.add("hidden");

    document.getElementById("registerPage")
        .classList.remove("hidden");
}


// Load Question
function loadQuestion() {

    const q =
        questions[currentQuestion];

    document.getElementById(
        "questionContainer"
    ).innerHTML = `

    <div class="question">

        <h3>
            Question ${currentQuestion + 1}
        </h3>

        <p>${q.question}</p>

        <div class="options">

            ${q.options.map(option => `

                <label>

                    <input
                        type="radio"
                        name="option"
                        value="${option}"

                        ${userAnswers[currentQuestion] === option
                            ? "checked"
                            : ""}>

                    ${option}

                </label>

            `).join("")}

        </div>

    </div>
    `;
}


// Save Answer
function saveAnswer() {

    const selected =
        document.querySelector(
            'input[name="option"]:checked'
        );

    if (selected) {

        userAnswers[currentQuestion] =
            selected.value;
    }
}


// Next Question
function nextQuestion() {

    saveAnswer();

    if (
        currentQuestion <
        questions.length - 1
    ) {

        currentQuestion++;

        loadQuestion();
    }
}


// Previous Question
function prevQuestion() {

    saveAnswer();

    if (currentQuestion > 0) {

        currentQuestion--;

        loadQuestion();
    }
}


// Timer
function startTimer() {

    timer = setInterval(() => {

        timeLeft--;

        const minutes =
            Math.floor(timeLeft / 60);

        const seconds =
            timeLeft % 60;

        document.getElementById("time")
            .innerText =

            `${String(minutes)
                .padStart(2, "0")}
             :
             ${String(seconds)
                .padStart(2, "0")}`;

        if (timeLeft <= 0) {

            clearInterval(timer);

            submitExam();
        }

    }, 1000);
}


// Submit Exam
function submitExam() {

    saveAnswer();

    clearInterval(timer);

    let score = 0;

    questions.forEach((q, index) => {

        if (
            userAnswers[index] === q.answer
        ) {

            score++;
        }

    });

    finalScore = score;

    document.getElementById("examPage")
        .classList.add("hidden");

    document.getElementById("resultPage")
        .classList.remove("hidden");

    document.getElementById("resultScore")
        .innerText =

        `You scored ${score}
         out of ${questions.length}`;
}


// Download PDF
function downloadPDF() {

    const { jsPDF } =
        window.jspdf;

    const doc = new jsPDF();

    doc.setFontSize(20);

    doc.text(
        "Bhagwant Global University",
        20,
        20
    );

    doc.setFontSize(16);

    doc.text(
        "Student Exam Result",
        20,
        35
    );

    doc.setFontSize(12);

    doc.text(
        "Student Name : " + currentUser,
        20,
        55
    );

    doc.text(
        "Roll Number : " + studentRoll,
        20,
        70
    );

    doc.text(
        "Email : " + studentEmail,
        20,
        85
    );

    doc.text(
        "Score : " +
        finalScore +
        " / " +
        questions.length,
        20,
        100
    );

    doc.text(
        "Generated by Bhagwant Global University",
        20,
        130
    );

    doc.save(
        currentUser + "_Result.pdf"
    );
}


// Restart
function restart() {

    location.reload();
}


// Dark / Light Mode
function toggleTheme() {

    document.body.classList.toggle("dark");
}