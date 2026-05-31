let currentIndex = 0;
const answers = document.querySelectorAll("#first_answer, #second_answer, #third_answer, #fourth_answer");
// answers.forEach(li => li.style.pointerEvents = "none");
const list = document.querySelector(".questions-and-btn ul");
const nextBtn = document.getElementById("next_btn");
nextBtn.disabled = true;
let hasAnswered = false; 

document.addEventListener("DOMContentLoaded", () => {
  document.querySelector(".quiz").classList.remove("d-none");
  showUp(currentIndex);
  backgroundSound();
  soundOnClick();
});

function showQuestion(index) {
  let questionElement = document.getElementById("question_text");
  questionElement.textContent = questions[index].question;
}
// showQuestion
// “I create a variable called questionElement that stores the HTML element with ID question_text.
// Then I replace the text inside that element with the question from the questions array.”

// Here is the clean, correct version of what your function does:
// Define a function named showQuestion that receives an index
// Find the HTML element with ID question_text
// Replace its text with questions[index].question

// function showAnswers(index) {
//     const answers = questions[index].answers;
//     document.getElementById("first_answer").textContent = answers[0];
//     document.getElementById("second_answer").textContent = answers[1];
//     document.getElementById("third_answer").textContent = answers[2];
//     document.getElementById("fourth_answer").textContent = answers[3];

// }

function showAnswers(index) {
  const answers = questions[index].answers;
  const licontainer = document.querySelectorAll(
    "#first_answer,#second_answer,#third_answer,#fourth_answer");
  licontainer.forEach((value, i) => {
    value.textContent = answers[i];
  });
}

function showExplanation(index) {
  let explanationElement = document.getElementById("facts");
  explanationElement.textContent = questions[index].explanation;
}

function showUp(index) {
  showQuestion(currentIndex);
  showAnswers(currentIndex);
  // showExplanation(currentIndex);
}

function markRightAnswer() {
  const correct = questions[currentIndex].right_answer;
  answers.forEach((li, i) => {
    if (i === correct) {
      li.classList.add("right-answer");
    }
  });
}

function markWrongAnswer(index) {
  const correct = questions[currentIndex].right_answer;
  answers.forEach((li, i) => {
    if (i !== correct) {
      li.classList.add("wrong-answer");
    }
  });
}


function removeBackgroundColors() {
  answers.forEach((a) => {
    a.classList.remove("right-answer");
    a.classList.remove("wrong-answer");
  });
}

function resetClickAndColors() {
  const correct = questions[currentIndex].right_answer;
  markRightAnswer();
  markWrongAnswer();
}

function goNext() {
  currentIndex++;
  hasAnswered = false;
  nextBtn.disabled = true;
  document.getElementById("facts").classList.add("d-none");
  showAnswers(currentIndex);
  showExplanation(currentIndex);
  showUp(currentIndex);
  removeBackgroundColors();
}

// so must be this function called
nextBtn.addEventListener("click", () => {
  if (currentIndex === questions.length - 1) return;
  goNext();
});


// sound functions

function backgroundSound() {
  document.addEventListener(
    "click",
    () => {
      const backgroundSound = document.getElementById("background_music");
      backgroundSound.volume = 0.3;
      backgroundSound.play();
    },
    { once: true },
  );
}

function soundOnClick(index) {
  document.addEventListener("click", (li, index) => {
    const clickAudio = document.getElementById("click_audio");
    clickAudio.volume = 0.6;
    clickAudio.play();
  });
}

function addSuccessSoundOnClick () {
  const successSound = document.getElementById("right_sound");
  const correct = questions[currentIndex].right_answer;
  answers.forEach((answer, index) => {
      successSound.currentTime = 0;
      successSound.play();
    });
}

function addWrongSoundOnClick () {
const wrongSound = document.getElementById("wrong_sound");
const wrongAnswer = [currentIndex !== ("right_answer")];
wrongAnswer.forEach((wrongAnswer, index)=> {
  wrongSound.currentTime = 0;
  wrongSound.play();  
});
}

function addPoetryText() {
  const poetryElement = document.getElementById("text_poetry");
  poetryElement.innerHTML = poetry.join("<br>");
}

function changeHeaderColor () {
  const header = document.getElementById("color_header");
  header.classList.toggle("header-final");
}

function changeMainColor () {
  const mainBackground = document.getElementById("final_main");
  mainBackground.classList.toggle("main-final");
}


function changeFooterColor () {
  const footerColor = document.querySelector("footer");
  footerColor.classList.toggle("a");
}


function addPoetrySection() {
  document.querySelector(".quiz").classList.add("d-none");
  document.getElementById("poetry_section").classList.remove("d-none");
}

function stopBackgroundMusic () {
  const backgroundSound = document.getElementById("background_music");
  backgroundSound.pause();
  stopBackgroundMusic.currentTime = 0;
}

function playRapMusic () {
  const rapMusic = document.getElementById("rap_sound");
  rapMusic.play ();
  rapMusic.loop = true;
  playRapMusic.volume = 0.3;
}

  list.addEventListener("click", (event) => {
  if (hasAnswered) return; 
  hasAnswered = true;

  const correct = questions[currentIndex].right_answer;
  const clickedLi = event.target.closest("li");
  const clickedIndex = Array.from(answers).indexOf(clickedLi);

  if (clickedIndex === correct) {
    markRightAnswer();
    addSuccessSoundOnClick();
  } else {
    markWrongAnswer();
    markRightAnswer();
    addWrongSoundOnClick();
  }

  nextBtn.disabled = false;
  showExplanation(currentIndex);
  document.getElementById("facts").classList.remove("d-none");

  if (currentIndex === questions.length - 1) {
    addPoetrySection();
    changeHeaderColor();
    changeMainColor();
    addPoetryText();
    changeFooterColor();
    stopBackgroundMusic();
    playRapMusic();
  }
});


