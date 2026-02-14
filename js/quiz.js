// ===================================
// QUIZ FUNCTIONALITY
// ===================================

const quizData = [
    {
        question: "When we met for first time? 📅",
        options: ["22 Feb 💕", "14 Feb 💝", "1 Jan 🎉", "25 Dec 🎄"],
        correct: 0
    },
    {
        question: "What we like to do the most? ✨",
        options: ["To travel 🌍", "Watch movies 🎬", "Cook together 👨‍🍳", "Play games 🎮"],
        correct: 0
    },
    {
        question: "What is our favourite food? 🍽️",
        options: ["Pizza 🍕", "Burger 🍔", "Vada Pav 🥙", "Biryani 🍛"],
        correct: 2
    },
    {
        question: "Which is our favourite place? 🏛️",
        options: ["Beach 🏖️", "Mountains ⛰️", "Iskcon Temple 🕉️", "Mall 🛍️"],
        correct: 2
    },
    {
        question: "What do Sam like most about you? 💖",
        options: ["Maudi's smile 😊", "Maudi's eyes 👀", "Maudi's laugh 😄", "Maudi's kindness 💝"],
        correct: 0
    }
];

let currentQuestion = 0;
let score = 0;
let quizStarted = false;

function initQuiz() {
    const quizContainer = document.getElementById('quizContainer');
    const quizCard = quizContainer.querySelector('.quiz-card');
    const quizResult = document.getElementById('quizResult');

    if (!quizCard) return;

    // Show first question
    showQuestion();

    // Restart button
    const restartBtn = document.getElementById('quizRestart');
    if (restartBtn) {
        restartBtn.addEventListener('click', restartQuiz);
    }
}

function showQuestion() {
    if (currentQuestion >= quizData.length) {
        showResults();
        return;
    }

    const question = quizData[currentQuestion];
    const progressEl = document.getElementById('quizProgress');
    const questionEl = document.getElementById('quizQuestion');
    const optionsEl = document.getElementById('quizOptions');

    if (!progressEl || !questionEl || !optionsEl) return;

    // Update progress
    progressEl.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;

    // Update question
    questionEl.textContent = question.question;

    // Clear and create options
    optionsEl.innerHTML = '';
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'quiz-option';
        button.textContent = option;
        button.addEventListener('click', () => selectAnswer(index));
        optionsEl.appendChild(button);
    });
}

function selectAnswer(selectedIndex) {
    const question = quizData[currentQuestion];
    const options = document.querySelectorAll('.quiz-option');

    // Disable all options
    options.forEach(opt => {
        opt.style.pointerEvents = 'none';
    });

    if (selectedIndex === question.correct) {
        // Correct answer
        options[selectedIndex].classList.add('correct');
        score++;

        // Create floating hearts
        createFloatingHearts(options[selectedIndex]);

        // Move to next question after delay
        setTimeout(() => {
            currentQuestion++;
            showQuestion();
        }, 1500);
    } else {
        // Wrong answer
        options[selectedIndex].classList.add('wrong');

        // Show correct answer
        setTimeout(() => {
            options[question.correct].classList.add('correct');
        }, 500);

        // Move to next question after delay
        setTimeout(() => {
            currentQuestion++;
            showQuestion();
        }, 2500);
    }
}

function createFloatingHearts(element) {
    const rect = element.getBoundingClientRect();
    for (let i = 0; i < 5; i++) {
        const heart = document.createElement('div');
        heart.textContent = '❤️';
        heart.style.position = 'fixed';
        heart.style.left = rect.left + rect.width / 2 + 'px';
        heart.style.top = rect.top + 'px';
        heart.style.fontSize = '2rem';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '9999';
        heart.style.animation = 'float-up 2s ease-out forwards';
        heart.style.animationDelay = i * 0.1 + 's';
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 2000);
    }
}

function showResults() {
    const quizCard = document.querySelector('.quiz-card');
    const quizResult = document.getElementById('quizResult');
    const resultTitle = document.getElementById('resultTitle');
    const resultMessage = document.getElementById('resultMessage');

    if (!quizCard || !quizResult) return;

    quizCard.classList.add('hidden');
    quizResult.classList.remove('hidden');

    const percentage = (score / quizData.length) * 100;

    if (percentage === 100) {
        resultTitle.textContent = 'Perfect Score! 💕';
        resultMessage.textContent = 'You know us perfectly! Our love story is written in your heart, just as it is in mine.';
    } else if (percentage >= 80) {
        resultTitle.textContent = 'Amazing! ❤️';
        resultMessage.textContent = `You got ${score} out of ${quizData.length} correct! You know our story so well. Every moment with you is unforgettable.`;
    } else if (percentage >= 60) {
        resultTitle.textContent = 'Great Job! 💖';
        resultMessage.textContent = `You got ${score} out of ${quizData.length} correct! We have so many beautiful memories together, and we'll create countless more.`;
    } else {
        resultTitle.textContent = 'Sweet Effort! 💝';
        resultMessage.textContent = `You got ${score} out of ${quizData.length} correct! But that's okay - what matters is that we're creating new memories every single day.`;
    }
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;

    const quizCard = document.querySelector('.quiz-card');
    const quizResult = document.getElementById('quizResult');

    if (quizCard && quizResult) {
        quizResult.classList.add('hidden');
        quizCard.classList.remove('hidden');
        showQuestion();
    }
}

// Initialize quiz when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initQuiz);
} else {
    initQuiz();
}
