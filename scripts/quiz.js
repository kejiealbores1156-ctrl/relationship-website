import { audioTrack } from "./general/soundtrack.js";
audioTrack()

const itemList = [{
    question: "When did we start our relationship?",
    choiceA: "September 7, 2025",
    choiceB: "October 3, 2025",
    choiceC: "September 17, 2025",
    choiceD: "October 2, 2025",
    correctLetter: "letterB",
    itemNum: "1/10"
},
{
    question: "When did aki confess his feelings?",
    choiceA: "October 1, 2025",
    choiceB: "October 2, 2025",
    choiceC: "October 3, 2025",
    choiceD: "October 4, 2025",
    correctLetter: "letterB",
    itemNum: "2/10"
},
{
    question: "When did aki first kiss you?",
    choiceA: "First date",
    choiceB: "Second date",
    choiceC: "Third date",
    choiceD: "Fourth date",
    correctLetter: "letterB",
    itemNum: "3/10"
},
{
    question: "In what place did aki first kiss you?",
    choiceA: "Boulevard",
    choiceB: "School",
    choiceC: "Isla Mart",
    choiceD: "Beach",
    correctLetter: "letterD",
    itemNum: "4/10"
},
{
    question: "Who is our first little companion?",
    choiceA: "Aiki",
    choiceB: "Snowy",
    choiceC: "Foxy",
    choiceD: "Zurich Axyl",
    correctLetter: "letterB",
    itemNum: "5/10"
},
{
    question: "What was the first gift aki gave you?",
    choiceA: "Handmade Crochets",
    choiceB: "Love Letter",
    choiceC: "Stuff Toy",
    choiceD: "Keychain",
    correctLetter: "letterA",
    itemNum: "6/10"
},
{
    question: "What drink does aki give to you when you're mad?",
    choiceA: "C2",
    choiceB: "Mogu Mogu",
    choiceC: "Buko Juice",
    choiceD: "Yakult",
    correctLetter: "letterA",
    itemNum: "7/10"
},
{
    question: "Where was our first date?",
    choiceA: "Beach",
    choiceB: "Isla Mart",
    choiceC: "Boulevard",
    choiceD: "Shrine",
    correctLetter: "letterC",
    itemNum: "8/10"
},
{
    question: "Why did aki fall in love with you?",
    choiceA: "Because I am friendly",
    choiceB: "Because I am pretty",
    choiceC: "Because of my cute actions",
    choiceD: "Because I forget he exist",
    correctLetter: "letterC",
    itemNum: "9/10"
},
{
    question: "Why does aki love you?",
    choiceA: "Because I am pretty",
    choiceB: "Because I am kind",
    choiceC: "Because I am cute",
    choiceD: "Because it's me",
    correctLetter: "letterD",
    itemNum: "10/10"
}
]
const mainHTML = document.querySelector('.main-html')
function generateQuestionHTML(item) {
    let html = `
            <div class="progress-section">
        <div class="progress-label-part">
          <p class="quiz-title">OUR LITTLE QUIZ - EASY</p>
          <p class="item-number-all">${item.itemNum}</p>
        </div>
        <div class="progress-bar-container">
          <div class="progress-bar js-progress-bar"></div>
        </div>
      </div>
      <div class="question-section js-question-section">
        <p class="question">${item.question}</p>
        <p class="answer-section-label">Choose your answer:</p>
        <div class="answer-section">
          <button class="answer-btn js-answer-btn" data-answer-id="letterA">
            <p class="letter-answer">A</p>
            <p class="answer-content">${item.choiceA}</p>
          </button>
          <button class="answer-btn js-answer-btn" data-answer-id="letterB">
            <p class="letter-answer">B</p>
            <p class="answer-content">${item.choiceB}</p>
          </button>
          <button class="answer-btn js-answer-btn" data-answer-id="letterC">
            <p class="letter-answer">C</p>
            <p class="answer-content">${item.choiceC}</p>
          </button>
          <button class="answer-btn js-answer-btn" data-answer-id="letterD">
            <p class="letter-answer">D</p>
            <p class="answer-content">${item.choiceD}</p>
          </button>
        </div>
      </div>
      <div class="bottom-section">
        <p class="bottom-text">Don't forget our memories and moments.</p>
        <button class="next-btn js-next-btn">Next</button>
      </div>
        `
    mainHTML.innerHTML = html
    const progressBar = document.querySelector('.js-progress-bar')
    progressBar.style.width = `${eval(item.itemNum)*100}%`
}
let index = 0
let correctAnswers = 0;
function generatePage() {
    generateQuestionHTML(itemList[index])

const answerBTn = document.querySelectorAll('.js-answer-btn')
let selectedAnswer = '';
answerBTn.forEach((button) => {
    button.addEventListener(('click'), () => {
        const { answerId } = button.dataset
        button.classList.toggle('selected-answer')
        selectedAnswer = answerId
        answerBTn.forEach((other) => {
            if (other !== button) {
                other.classList.remove('selected-answer')
            }
        })
    })
})

const nextBtn = document.querySelector('.js-next-btn')

nextBtn.addEventListener('click', () => {
    if (itemList[index].correctLetter === selectedAnswer) {
        correctAnswers++
    }
    index++
    if (index < 10) {
        generatePage()
    } else {
        mainHTML.classList.add('new-main')
        generateAssessPage()
    }
    
    console.log(index)
    console.log(correctAnswers)
})

}
generatePage()

let percentClass = localStorage.getItem('scoreClass');
let percent = localStorage.getItem('scorePercent');
function generateAssessPage() {
    let html = '';
    const score = `${correctAnswers}/10`
    percent = `${(correctAnswers/10)*100}%`
    percentClass = '';
    let remark = '';

    if (eval(score) < 0.6) {
        percentClass = 'low-remark'
        remark = 'Nice job babb! Still gotta recall a few of our moments!!^^'
    } else if (eval(score) >= 0.6 && eval(score) < 0.8) {
        percentClass = 'mid-remark'
        remark = 'Good job babe! looking good in your memory, just have to recall some things!!^^'
    } else if (eval(score) > 0.8) {
        percentClass = 'high-remark'
        remark = 'Great job babyy! You remembered all of our little moments!!^^'
    }
    html += `
        <p class="congratulations">
        Congratulations! You have finished the quiz!
      </p>
      <div class="assessment">
        <p class="assessment-header">Quiz Assessment:</p>
        <p class="score">Score: ${score}</p>
        <p class="score-rate">
          Score rate: <span class="${percentClass}">${percent}</span>
        </p>
      </div>
      <p class="remarks">
        ${remark}
      </p>
      <a href="quiz.html">
      <button class="return-btn">Return</button></a>
    `
    mainHTML.innerHTML = html
    localStorage.setItem('scoreClass', percentClass)
    localStorage.setItem('scorePercent', percent)
}