const questions = [
    {
        question: "What is JavaScript?",
        answers: [
            {text:"JavaScript is a scripting language used to make the website interactive", correct: true},
            {text:"JavaScript is an assembly language used to make the website interactive", correct: false},
            {text:"JavaScript is a compiled language used to make the website interactive", correct: false},
            {text:"None of the mentioned", correct: false}
        ]
    },
    {
        question: "Which of the following is correct about JavaScript?",
        answers: [
            {text:"JavaScript is an Object-Based language" , correct: true},
            {text:" JavaScript is Assembly-language", correct: false},
            {text: "JavaScript is an Object-Oriented language", correct: false},
            {text: "JavaScript is a High-level language", correct: false}
        ]
    },
    {
        question: "Among the given statements, which statement defines closures in JavaScript?",
        answers: [
            {text: "JavaScript is a function that is enclosed with references to its inner function scope", correct: false},
            {text: "JavaScript is a function that is enclosed with references to its lexical environment", correct: true},
            {text: "JavaScript is a function that is enclosed with the object to its inner function scope", correct: false},
            {text: "None of the mentioned", correct: false}
        ]
    },
    {
        question: "Arrays in JavaScript are defined by which of the following statements?",
        answers: [
            {text: "It is an ordered list of values", correct: true},
            {text: "It is an ordered list of objects", correct: false},
            {text: "It is an ordered list of string", correct: false},
            {text: "It is an ordered list of functions", correct: false}
        ]
    },
    {
        question: "Which of the following is not javascript data types?",
        answers: [
            {text: "Null type", correct: false},
            {text: "Undefined type", correct: false},
            {text: "Number type", correct: false},
            {text: "All of the mentioned", correct: true}
        ]
    },
    {
        question: "Where is Client-side JavaScript code is embedded within HTML documents?",
        answers: [
            {text: "A URL that uses the special javascript:code", correct: false},
            {text: "A URL that uses the special javascript:protocol", correct: true},
            {text: "A URL that uses the special javascript:encoding", correct: false},
            {text: "A URL that uses the special javascript:stack", correct: false}
        ]
    }
]

console.log(questions)

const questionEl = document.querySelector("#question-el")
const answerBtns = document.querySelector(".answer-btns")
const nextBtn = document.querySelector(".next-btn")

console.log(questionEl, answerBtns, nextBtn)

let currentQuestionIndex 
let score

function startQuiz() {
    currentQuestionIndex = 0
    score = 0

    console.log(currentQuestionIndex, score)

    showQuestion()
}

function showQuestion() {
    reset()

    const currentQuestion = questions[currentQuestionIndex]
    console.log(currentQuestion)
    const currentQuestionNumber = currentQuestionIndex + 1
    console.log(currentQuestionNumber)


    questionEl.textContent = currentQuestionNumber + ". " + currentQuestion.question

    let questionAnswers = currentQuestion.answers
    console.log(questionAnswers)

    questionAnswers.forEach(answer => {
        let answerBtn = document.createElement("button")
        answerBtn.innerHTML = answer.text
        console.log(answerBtn)

        if(answer.correct) {
            answerBtn.dataset.correct = answer.correct
        }

        answerBtn.addEventListener("click", selectAnswer)

        answerBtns.appendChild(answerBtn)
    })
}

function selectAnswer(e) {
    const selectedBtn = e.target
    console.log(selectedBtn)
    const isCorrect = selectedBtn.dataset.correct === 'true'
    console.log(isCorrect)

    if (isCorrect) {
        selectedBtn.classList.add("correct")
        score++
    }else {
        selectedBtn.classList.add("inCorrect")
    }

    const ArrayofButtons = Array.from(answerBtns.children)
    console.log(ArrayofButtons)

    ArrayofButtons.forEach(button => {
        if (button.correct) {
            selectedBtn.classList.add("correct")
        }
        button.disabled = "true"
    })
    nextBtn.style.display = "block"
}

function showScore() {
    reset()

    questionEl.textContent = `Your score is ${score} out of ${questions.length}`

    nextBtn.innerHTML = "Try Again"

    nextBtn.style.display = "block"
}

function handleNxtBtn() {
    currentQuestionIndex++

    if (currentQuestionIndex < questions.length) {
        showQuestion()
    }else{
        showScore()
    }

}

nextBtn.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        handleNxtBtn()
    }else{
        startQuiz()
    }
})

function reset() {
    nextBtn.style.display = "none"

    while (answerBtns.firstChild) {
        answerBtns.removeChild(answerBtns.firstChild)
    }
}

startQuiz()