const quizData = [
    {
        question: "주인공 석우가 장애를 가진 친구 영택이의 가방을 들어주게 된 계기는 무엇인가요?",
        options: [
            { text: "선생님의 부탁으로 인해서", isCorrect: true, rationale: "담임 선생님께서 영택이와 집이 같은 방향인 석우에게 가방을 들어달라고 부탁하셨기 때문입니다." },
            { text: "석우가 먼저 스스로 하겠다고 해서", isCorrect: false, rationale: "처음에는 석우의 자발적인 선택보다는 선생님의 권유로 시작되었습니다." }
        ]
    },
    {
        question: "석우가 영택이의 가방을 들어주면서 가장 힘들었던 점이나 고민은 무엇이었나요?",
        options: [
            { text: "가방이 너무 무거워서 어깨가 아픈 것", isCorrect: false, rationale: "육체적인 힘듦보다 친구들의 시선과 놀림이 더 큰 고민이었습니다." },
            { text: "친구들이 '가방 셔틀'이라며 놀리는 시선", isCorrect: true, rationale: "주변 친구들이 석우를 돕는 아이가 아닌 부림을 당하는 아이로 오해하고 놀리는 것에 상처를 받았습니다." }
        ]
    },
    {
        question: "영택이가 석우에게 미안하고 고마운 마음을 담아 건네준 선물은 무엇인가요?",
        options: [
            { text: "직접 그린 그림", isCorrect: false, rationale: "그림이 아니라 영택이가 아끼던 학용품을 주었습니다." },
            { text: "사탕과 깎아 놓은 연필", isCorrect: true, rationale: "영택이는 자신의 고마운 마음을 표현하기 위해 정성껏 깎은 연필과 간식을 석우에게 주었습니다." }
        ]
    },
    {
        question: "석우가 영택이의 가방을 들어주며 받은 '모범상'에 대해 석우는 어떻게 느꼈나요?",
        options: [
            { text: "진심으로 기쁘고 자랑스러웠다", isCorrect: false, rationale: "오히려 영택이에게 미안한 마음이 들어 마음껏 기뻐하지 못했습니다." },
            { text: "영택이에게 미안하고 부끄러운 마음이 들었다", isCorrect: true, rationale: "자신은 억지로 도와준 부분도 있다고 생각했기에 영택이 앞에서 상을 받는 것을 미안해했습니다." }
        ]
    },
    {
        question: "이 책이 우리에게 주는 가장 중요한 교훈은 무엇일까요?",
        options: [
            { text: "장애를 가진 친구도 우리와 똑같은 친구이며 진정한 배려가 필요하다", isCorrect: true, rationale: "단순히 도와주는 것을 넘어 서로를 이해하고 마음을 나누는 친구 관계의 중요성을 보여줍니다." },
            { text: "선생님 말씀을 잘 들어야 상을 받을 수 있다", isCorrect: false, rationale: "상보다 중요한 것은 타인을 향한 진심 어린 마음과 공감입니다." }
        ]
    }
];

let currentQuestionIndex = 0;
let score = 0;

const startScreen = document.getElementById('start-screen');
const questionScreen = document.getElementById('question-screen');
const resultScreen = document.getElementById('result-screen');
const feedbackModal = document.getElementById('feedback-modal');

const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const nextBtn = document.getElementById('next-btn');

const questionNumberText = document.getElementById('question-number');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const progressBar = document.getElementById('progress-bar');

const feedbackTitle = document.getElementById('feedback-title');
const feedbackText = document.getElementById('feedback-text');
const feedbackIcon = document.getElementById('feedback-icon');

const finalScoreText = document.getElementById('final-score');
const totalQuestionsText = document.getElementById('total-questions');

startBtn.addEventListener('click', startQuiz);
restartBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    startScreen.classList.add('hidden');
    resultScreen.classList.add('hidden');
    questionScreen.classList.remove('hidden');
    showQuestion();
}

function showQuestion() {
    const q = quizData[currentQuestionIndex];
    questionNumberText.innerText = `문제 ${currentQuestionIndex + 1}`;
    questionText.innerText = q.question;
    
    // Update progress bar
    const progress = ((currentQuestionIndex) / quizData.length) * 100;
    progressBar.style.width = `${progress}%`;

    optionsContainer.innerHTML = '';
    q.options.sort(() => Math.random() - 0.5).forEach(option => {
        const btn = document.createElement('button');
        btn.innerText = option.text;
        btn.classList.add('option-btn');
        btn.addEventListener('click', () => selectOption(option));
        optionsContainer.appendChild(btn);
    });
}

function selectOption(option) {
    feedbackModal.classList.remove('hidden');
    if (option.isCorrect) {
        score++;
        feedbackIcon.innerText = '✅';
        feedbackTitle.innerText = '정답입니다! 참 잘했어요!';
        feedbackTitle.style.color = '#66bb6a';
    } else {
        feedbackIcon.innerText = '❌';
        feedbackTitle.innerText = '아쉬워요! 다시 생각해볼까요?';
        feedbackTitle.style.color = '#ef5350';
    }
    feedbackText.innerText = option.rationale;
}

function nextQuestion() {
    feedbackModal.classList.add('hidden');
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        showQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    questionScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    progressBar.style.width = '100%';
    
    finalScoreText.innerText = score;
    totalQuestionsText.innerText = quizData.length;
    
    const resultMessage = document.getElementById('result-message');
    if (score === quizData.length) {
        resultMessage.innerText = "와우! 만점이에요! 책 박사님이시네요! 🏆";
    } else if (score >= quizData.length / 2) {
        resultMessage.innerText = "정말 잘했어요! 조금만 더 하면 만점도 가능해요! 👍";
    } else {
        resultMessage.innerText = "괜찮아요! 다시 한번 도전해보면 더 잘할 수 있을 거예요! 😊";
    }
}
