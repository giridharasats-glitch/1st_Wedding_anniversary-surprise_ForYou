// =====================================
// LOGIN
// =====================================

function checkLogin() {

    let username =
        document.getElementById(
            "username"
        ).value.trim();

    let password =
        document.getElementById(
            "password"
        ).value.trim();

    if (
        username === "Giri_Navi" &&
        password === "05-June-2025"
    ) {

        document.getElementById(
            "loginPage"
        ).classList.add(
            "hidden"
        );

        document.getElementById(
            "introImagePage"
        ).classList.remove(
            "hidden"
        );
    }
    else {

        document.getElementById(
            "loginError"
        ).innerHTML =
            "❌ Wrong Username or Password. Please try again ❤️";
    }
}



// =====================================
// WELCOME PAGE
// =====================================

function startFunQuiz() {

    document.getElementById("readyPage").classList.add("hidden");

    document.getElementById("welcomePage").classList.add("hidden");

    document.getElementById("funQuizPage").classList.remove("hidden");

    loadFunQuestion();
}


function cancelQuiz() {

    alert(
        "😄 Sorry My Love...\n\nYou have only one option today ❤️\n\nLet's start the quiz ❤️"
    );

    startFunQuiz();
}



// =====================================
// FUN QUIZ QUESTIONS
// =====================================

let funQuizQuestions = [

{
question:
"❤️ Have you sincerely loved me throughout this beautiful journey?",

options:[
"Yes ❤️",
"Of Course ❤️",
"Always ❤️"
]
},

{
question:
"❤️ Do you think marrying me was one of the best decisions in your life?",

options:[
"Absolutely ❤️",
"Definitely ❤️",
"Without A Doubt ❤️"
]
},

{
question:
"😄 Who is more stubborn in our relationship?",

options:[
"Giri 😄",
"Navi 😄",
"Both 😄"
]
},

{
question:
"❤️ What is your favorite thing about me?",

options:[
"My Caring Nature ❤️",
"My Love ❤️",
"My Support ❤️",
"Everything ❤️"
]
},

{
question:
"📸 Which memory from our first year is your favorite?",

options:[
"Wedding Day ❤️",
"Trips Together ❤️",
"Daily Moments ❤️",
"Everything ❤️"
]
},

{
question:
"😄 Who gets angry first?",

options:[
"Giri 😄",
"Navi 😄",
"Depends 😄"
]
},

{
question:
"❤️ Who says sorry first?",

options:[
"Giri ❤️",
"Navi ❤️",
"Both ❤️"
]
},

{
question:
"❤️ What do you enjoy most about our time together?",

options:[
"Talking ❤️",
"Travelling ❤️",
"Laughing ❤️",
"Everything ❤️"
]
},

{
question:
"✨ Are you excited for our future together?",

options:[
"Very Excited ❤️",
"Extremely Excited ❤️",
"Can't Wait ❤️"
]
},

{
question:
"💍 Will you continue this beautiful journey with me forever?",

options:[
"Yes Forever ❤️",
"Always ❤️",
"100% ❤️"
]
}

];



// =====================================
// FUN QUIZ VARIABLES
// =====================================

let currentFunQuestion = 0;



// =====================================
// LOAD FUN QUIZ QUESTION
// =====================================

function loadFunQuestion() {

    let q =
        funQuizQuestions[
            currentFunQuestion
        ];

    document.getElementById(
        "funQuestionNo"
    ).innerHTML =
        "Question " +
        (currentFunQuestion + 1) +
        " / " +
        funQuizQuestions.length;

    document.getElementById(
        "funQuestion"
    ).innerHTML =
        q.question;

    let optionsHTML = "";

    q.options.forEach(option => {

        optionsHTML += `

        <button
            class="optionBtn"
            onclick="answerFunQuestion()">

            ${option}

        </button>

        `;

    });

    document.getElementById(
        "funOptions"
    ).innerHTML =
        optionsHTML;
}



// =====================================
// ANSWER FUN QUESTION
// =====================================

function answerFunQuestion() {

    // Question 1 Special Page

    if (
        currentFunQuestion === 0
    ) {

        document.getElementById(
            "funQuizPage"
        ).classList.add(
            "hidden"
        );

        document.getElementById(
            "loveMessagePage"
        ).classList.remove(
            "hidden"
        );

        return;
    }

    currentFunQuestion++;

    if (
        currentFunQuestion <
        funQuizQuestions.length
    ) {

        loadFunQuestion();
    }
    else {

        document.getElementById(
            "funQuizPage"
        ).classList.add(
            "hidden"
        );

        document.getElementById(
            "realQuizIntroPage"
        ).classList.remove(
            "hidden"
        );
    }
}



// =====================================
// LOVE MESSAGE PAGE
// =====================================

function continueFunQuiz() {

    document.getElementById(
        "loveMessagePage"
    ).classList.add(
        "hidden"
    );

    currentFunQuestion = 1;

    document.getElementById(
        "funQuizPage"
    ).classList.remove(
        "hidden"
    );

    loadFunQuestion();
}



// =====================================
// REAL QUIZ INTRO PAGE
// =====================================

function startRealQuiz() {

    document.getElementById(
        "realQuizIntroPage"
    ).classList.add(
        "hidden"
    );

    document.getElementById(
        "realQuizPage"
    ).classList.remove(
        "hidden"
    );

    loadRealQuestion();
}


let currentRealQuestion = 0;
let realQuizScore = 0;

let realQuizQuestions = [
{
question:"When did we know each other?",
options:["Childhood","Before Marriage","College Days"],
answer:"Childhood"
},

{
question:"When did we talk more?",
options:["Childhood","College Days","Before Marriage"],
answer:"College Days"
},

{
question:"When was Thuri Baby Shower?",
options:["17-09-2023","18-09-2023","19-09-2023"],
answer:"18-09-2023"
},

{
question:"Our first selfie and first special gift?",
options:["03-03-2024","15-03-2024","29-03-2024"],
answer:"03-03-2024"
},

{
question:"Before Marriage Our first day out?",
options:["28-03-2024","29-03-2024","30-03-2024"],
answer:"29-03-2024"
},

{
question:"Chittoor trip accident date?",
options:["16-05-2024","17-05-2024","18-05-2024"],
answer:"16-05-2024"
},

{
question:"Night movie in cithoor with your Anna and Anni?",
options:["27-07-2024","28-07-2024","29-07-2024"],
answer:"27-07-2024"
},

{
question:"First Ring Ceremony(urathivarthi)?",
options:["04-09-2024","05-09-2024","06-09-2024"],
answer:"06-09-2024"
},

{
question:"My Love Graduation day?",
options:["14-09-2024","15-09-2024","16-09-2024"],
answer:"14-09-2024"
},

{
question:"Before Marriage Chennai First Visit and First Exam and Special First Moment?",
options:["29-09-2024","30-09-2024","01-10-2024"],
answer:"29-09-2024"
},

{
question:"First Long Travel by Car Before Marriage From vellore to Bhavani(HomeTown)?",
options:["18-10-2024","19-10-2024","20-10-2024"],
answer:"18-10-2024"
},

{
question:"Sudden Plan Day Out Which is for Texvelly and Night Dinner at Dhaba?",
options:["01-11-2024","02-11-2024","03-11-2024"],
answer:"01-11-2024"
},

{
question:"Gold purchase For Engangement and Marriage Date?",
options:["15-11-2024","16-11-2024","17-11-2024"],
answer:"17-11-2024"
},

{
question:"Pre-wedding photoshoot?",
options:["28-29 Mar 2025","29-30 Mar 2025","30-31 Mar 2025"],
answer:"29-30 Mar 2025"
},

{
question:"Engagement dress purchase?",
options:["13-04-2025","14-04-2025","15-04-2025"],
answer:"14-04-2025"
},

{
question:"Engagement date?",
options:["21-04-2025","22-04-2025","23-04-2025"],
answer:"23-04-2025"
},

{
question:"Reception date?",
options:["03-06-2025","04-06-2025","05-06-2025"],
answer:"04-06-2025"
},

{
question:"Marriage date?",
options:["03-06-2025","04-06-2025","05-06-2025"],
answer:"05-06-2025"
},

{
question:"First Ooty trip?",
options:["09-10 Jun 2025","10-11 Jun 2025","11-12 Jun 2025"],
answer:"10-11 Jun 2025"
},

{
question:"Kodaikanal trip?",
options:["12-13 Jul 2025","13-14 Jul 2025","15-16 Jul 2025"],
answer:"12-13 Jul 2025"
},

{
question:"Pregnancy confirmation?",
options:["04-01-2026","05-01-2026","06-01-2026"],
answer:"04-01-2026"
},

{
question:"First scan?",
options:["02-03-2026","03-03-2026","04-03-2026"],
answer:"02-03-2026"
},

{
question:"Anomaly scan?",
options:["06-05-2026","07-05-2026","08-05-2026"],
answer:"06-05-2026"
},

{
question:"Baby shower?",
options:["04-06-2026","05-06-2026","06-06-2026"],
answer:"04-06-2026"
},

{
question:"Baby arrival?",
options:["07-09-2026","08-09-2026","09-09-2026"],
answer:"08-09-2026"
}
];


function loadRealQuestion() {

    let q = realQuizQuestions[currentRealQuestion];

    document.getElementById("realQuestionNo").innerHTML =
        "Memory Question " + (currentRealQuestion + 1) + " / " + realQuizQuestions.length;

    document.getElementById("realQuestion").innerHTML = q.question;

    let html = "";

    q.options.forEach(option => {
        html += `
        <button class="optionBtn" onclick="answerRealQuestion('${option}')">
            ${option}
        </button>`;
    });

    document.getElementById("realOptions").innerHTML = html;
}


function answerRealQuestion(selectedAnswer) {

    let q = realQuizQuestions[currentRealQuestion];

    if (selectedAnswer === q.answer) {
        realQuizScore++;
    }

    currentRealQuestion++;

    if (currentRealQuestion === 20) {
    setTimeout(() => {

        document.getElementById("realQuizPage").classList.add("hidden");
        document.getElementById("newJourneyPage").classList.remove("hidden");

    }, 300);

    return;
}

    if (currentRealQuestion < realQuizQuestions.length) {
        loadRealQuestion();
    }
    else {
        showResult();
    }
}


function showResult() {

    document.getElementById("realQuizPage").classList.add("hidden");
    document.getElementById("resultPage").classList.remove("hidden");

    document.getElementById("scoreText").innerHTML =
        realQuizScore + " / " + realQuizQuestions.length;

    let msg = "";

    if (realQuizScore >= 23) {
        msg = "🏆 Memory Queen ❤️";
    } else if (realQuizScore >= 18) {
        msg = "🥰 Amazing Memory ❤️";
    } else if (realQuizScore >= 12) {
        msg = "😊 Good Try My Love ❤️";
    } else {
        msg = "😂 We Need More Date Nights ❤️";
    }

msg += `
<br><br>
Don't worry if the score is low ❤️
<br><br>
This quiz is just for entertainment and fun ❤️
<br><br>

Love is not measured by score… it is felt in every heartbeat of mine for you ❤️
<br><br>

I may be in Chennai, far in distance… but my heart has never been away from you 💕
<br><br>

My nights are peaceful only when you are in my thoughts… without you, even my sleep feels incomplete 🌙❤️
<br><br>

You are not just my love… you are my comfort, my peace, and my forever home 💖
<br><br>

Thank you for being the most beautiful part of my life ❤️
`;
    document.getElementById("scoreMessage").innerHTML = msg;
}


function showAnniversaryPage() {

    document.getElementById("resultPage").classList.add("hidden");
    document.getElementById("anniversaryPage").classList.remove("hidden");
}

function showImagePage() {

    document.getElementById("anniversaryPage").classList.add("hidden");
    document.getElementById("imagePage").classList.remove("hidden");
}

function showFinalPage() {

    document.getElementById("imagePage").classList.add("hidden");
    document.getElementById("finalPage").classList.remove("hidden");
}

// =============================
// HEART ANIMATION BACKGROUND
// =============================

function createHeart() {

    const heart = document.createElement("div");
    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (10 + Math.random() * 30) + "px";
    heart.style.animationDuration = (3 + Math.random() * 5) + "s";

    document.getElementById("heart-bg").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}

function goToReadyPage() {

    document.getElementById("welcomePage").classList.add("hidden");

    document.getElementById("readyPage").classList.remove("hidden");
}

function notReady() {

    alert("😄 You don’t have option to escape ❤️");

    startFunQuiz();
}

function showRatingPage() {
    document.getElementById("finalPage").classList.add("hidden");
    document.getElementById("ratingPage").classList.remove("hidden");
}

function showSurprise() {
    document.getElementById("ratingPage").classList.add("hidden");
    document.getElementById("surprisePage").classList.remove("hidden");
}


// generate hearts continuously
setInterval(createHeart, 300);

function shareOnWhatsApp() {

    let score = realQuizScore;
    let total = realQuizQuestions.length;

    let message = 
`❤️ Our 1st Wedding Anniversary Quiz ❤️

I just completed our memory journey 💖

My Score: ${score} / ${total}

From childhood friends to life partners...
From love to marriage...
From two hearts to three soon...

Every moment with you is my favorite chapter of life ❤️

Thank you for this beautiful journey 💕`;

    let encodedMessage = encodeURIComponent(message);

    let whatsappURL = 
        "https://api.whatsapp.com/send?text=" + encodedMessage;

    window.open(whatsappURL, "_blank");
}

function showGiftPage() {

    document.getElementById("anniversaryPage").classList.add("hidden");
    document.getElementById("giftPage").classList.remove("hidden");
}

function goToWelcomePage() {

    document.getElementById("introImagePage").classList.add("hidden");

    document.getElementById("welcomePage").classList.remove("hidden");
}

function continueRealQuiz() {

    document.getElementById("newJourneyPage").classList.add("hidden");

    if (currentRealQuestion < realQuizQuestions.length) {
        document.getElementById("realQuizPage").classList.remove("hidden");
        loadRealQuestion();
    } else {
        showResult();
    }
}


function startJourney() {

    // hide start page
    document.getElementById("startPage").classList.add("hidden");

    // show login page
    document.getElementById("loginPage").classList.remove("hidden");

    // start music (IMPORTANT for mobile)
    const music = document.getElementById("bgMusic");

    if (music) {
        music.volume = 0.4;
        music.play().catch(() => {
            console.log("Music blocked until user interaction");
        });
    }
}


// ❤️ FULL MUSIC SYSTEM
window.addEventListener("load", function () {

    const songs = [
        "romaticSong.mp3",
        "Vazhithunaiye.mp3",
        "Railin Oligal.mp3"
    ];

    let currentSong = 0;
    const music = document.getElementById("bgMusic");

    if (!music) return;

    music.volume = 0.4;

    // 🎵 play song
    function playSong(index) {
        music.src = songs[index];
        music.load();

        music.play().catch(() => {
            console.log("Autoplay blocked - waiting for user click");
        });
    }

    // ▶️ start first song
    playSong(currentSong);

    // ⏭️ next song when current ends
    music.addEventListener("ended", function () {

        currentSong++;

        if (currentSong >= songs.length) {
            currentSong = 0; // 🔁 loop forever
        }

        playSong(currentSong);
    });


    // 👆 fallback for mobile (VERY IMPORTANT)
    function enableAudio() {

        music.play().catch(() => {});

        document.removeEventListener("click", enableAudio);
        document.removeEventListener("touchstart", enableAudio);
    }

    document.addEventListener("click", enableAudio);
    document.addEventListener("touchstart", enableAudio);


    // ❤️ floating hearts
    setInterval(() => {

        let heart = document.createElement("div");
        heart.classList.add("heart");
        heart.innerHTML = "❤️";

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = (Math.random() * 20 + 10) + "px";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 6000);

    }, 300);

});