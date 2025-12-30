let flashcards = [
    { question: "What is HTML?", answer: "Hypertext Markup Language" },
    { question: "What is CSS?", answer: "Cascading Style Sheets" },
    { question: "What is JavaScript?", answer: "A programming language for the web" }
];

let currentIndex = 0;

const flashcardEl = document.getElementById('flashcard');
const questionEl = document.getElementById('card-question');
const answerEl = document.getElementById('card-answer');
const showAnswerBtn = document.getElementById('show-answer');

const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');

const newQuestionInput = document.getElementById('new-question');
const newAnswerInput = document.getElementById('new-answer');
const addCardBtn = document.getElementById('add-card');

const editCardBtn = document.getElementById('edit-card');
const deleteCardBtn = document.getElementById('delete-card');

function renderCard() {
    if(flashcards.length === 0){
        questionEl.textContent = "No flashcards available";
        answerEl.textContent = "";
        return;
    }
    flashcardEl.classList.remove('show-answer');
    questionEl.textContent = flashcards[currentIndex].question;
    answerEl.textContent = flashcards[currentIndex].answer;
}

showAnswerBtn.addEventListener('click', () => {
    flashcardEl.classList.toggle('show-answer');
});

prevBtn.addEventListener('click', () => {
    if(flashcards.length === 0) return;
    currentIndex = (currentIndex - 1 + flashcards.length) % flashcards.length;
    renderCard();
});

nextBtn.addEventListener('click', () => {
    if(flashcards.length === 0) return;
    currentIndex = (currentIndex + 1) % flashcards.length;
    renderCard();
});

addCardBtn.addEventListener('click', () => {
    const question = newQuestionInput.value.trim();
    const answer = newAnswerInput.value.trim();
    if(question && answer){
        flashcards.push({ question, answer });
        newQuestionInput.value = "";
        newAnswerInput.value = "";
        currentIndex = flashcards.length - 1;
        renderCard();
    } else {
        alert("Please enter both question and answer.");
    }
});

editCardBtn.addEventListener('click', () => {
    if(flashcards.length === 0) return;
    const newQuestion = prompt("Edit Question", flashcards[currentIndex].question);
    const newAnswer = prompt("Edit Answer", flashcards[currentIndex].answer);
    if(newQuestion !== null && newAnswer !== null){
        flashcards[currentIndex].question = newQuestion;
        flashcards[currentIndex].answer = newAnswer;
        renderCard();
    }
});

deleteCardBtn.addEventListener('click', () => {
    if(flashcards.length === 0) return;
    flashcards.splice(currentIndex, 1);
    currentIndex = currentIndex % flashcards.length;
    renderCard();
});

// Initial render
renderCard();