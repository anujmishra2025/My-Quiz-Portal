const quizData = [
    { question: "Which protocol is used to send emails?", a: "HTTP", b: "FTP", c: "SMTP", d: "SSH", correct: "c" },
    { question: "What is the full form of IP?", a: "Internal Port", b: "Internet Protocol", c: "Intranet Process", d: "Interface Path", correct: "b" },
    { question: "Which layer of OSI model is responsible for routing?", a: "Physical", b: "Data Link", c: "Network", d: "Transport", correct: "c" },
    { question: "Standard port for HTTP is?", a: "21", b: "80", c: "443", d: "8080", correct: "b" }
];

const quiz = document.getElementById('quiz');
const questionEl = document.getElementById('question');
const progress = document.getElementById('progress');
const timeEl = document.getElementById('time');
const submitBtn = document.getElementById('submit');
const optionEls = document.querySelectorAll('.option');
const answerInputs = document.querySelectorAll('.answer');

let currentQuiz = 0;
let score = 0;
let timeLeft = 15;
let timer;
let selectedAnswer = null;

// Option click handling logic
optionEls.forEach(option => {
    option.addEventListener('click', () => {
        // Remove 'selected' class from all options
        optionEls.forEach(opt => opt.classList.remove('selected'));
        // Add 'selected' to the clicked option
        option.classList.add('selected');
        // Find the hidden radio button and check it
        const radioBtn = option.querySelector('input');
        radioBtn.checked = true;
        selectedAnswer = radioBtn.id;
    });
});

function startTimer() {
    clearInterval(timer);
    timeLeft = 15;
    timeEl.innerText = timeLeft;
    timer = setInterval(() => {
        timeLeft--;
        timeEl.innerText = timeLeft;
        if(timeLeft === 0) {
            handleNext(); // Skip if time runs out
        }
    }, 1000);
}

function loadQuiz() {
    // Reset selection for new question
    selectedAnswer = null;
    optionEls.forEach(opt => opt.classList.remove('selected'));
    answerInputs.forEach(input => input.checked = false);

    const currentQuizData = quizData[currentQuiz];
    questionEl.innerText = currentQuizData.question;
    document.getElementById('a_text').innerText = currentQuizData.a;
    document.getElementById('b_text').innerText = currentQuizData.b;
    document.getElementById('c_text').innerText = currentQuizData.c;
    document.getElementById('d_text').innerText = currentQuizData.d;
    
    // Progress bar update
    progress.style.width = `${(currentQuiz / quizData.length) * 100}%`;
    startTimer();
}

function handleNext() {
    if(selectedAnswer) {
        if(selectedAnswer === quizData[currentQuiz].correct) {
            score++;
        }
        
        currentQuiz++;
        if(currentQuiz < quizData.length) {
            loadQuiz();
        } else {
            clearInterval(timer);
            progress.style.width = `100%`;
            confetti(); // Trigger celebration
            quiz.innerHTML = `
                <div style="padding: 40px; text-align: center;">
                    <h2 style="font-size: 2rem;">Quiz Completed! 🏆</h2>
                    <p style="font-size: 1.5rem; color: #6366f1; font-weight: 600;">Your Final Score: ${score}/${quizData.length}</p>
                    <button onclick="location.reload()" style="margin-top:20px; border-radius:10px;">Restart Quiz</button>
                </div>
            `;
        }
    } else {
        alert("Please select an option before moving to the next question!");
    }
}

submitBtn.addEventListener('click', handleNext);

// Initial Call
loadQuiz();