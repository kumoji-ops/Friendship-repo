document.addEventListener('DOMContentLoaded', () => {

    /* ===============================
     🔊 SOUND SETUP (ADDED)
     =============================== */

  // Get the audio element from HTML
  const clickSound = document.getElementById('clickSound');

  // Reusable function to play the sound
  function playSound() {
    clickSound.currentTime = 0; // restart sound if clicked fast
    clickSound.play();
  }

  const startBtn = document.getElementById('startBtn');
  const nextBtn = document.getElementById('nextBtn');
  const nextBtn2 = document.getElementById('nextBtn2');
  const nextBtn3 = document.getElementById('nextBtn3');

  const startScreen = document.getElementById('startScreen');
  const quizScreen = document.getElementById('quizScreen');
  const quizScreen2 = document.getElementById('quizScreen2');
  const quizScreen3 = document.getElementById('quizScreen3');
  const quizScreen4 = document.getElementById('quizScreen4');

  let answer4 = "";

  startBtn.addEventListener('click', () => {
    playSound(); // 🔊 ADDED
    startScreen.style.display = 'none';
    quizScreen.style.display = 'block';
  });

  nextBtn.addEventListener('click', () => {
    playSound(); // 🔊 ADDED
    quizScreen.style.display = 'none';
    quizScreen2.style.display = 'block';
  });

  nextBtn2.addEventListener('click', () => {
    playSound(); // 🔊 ADDED
    quizScreen2.style.display = 'none';
    quizScreen3.style.display = 'block';
  });

  nextBtn3.addEventListener('click', () => {
    playSound(); // 🔊 ADDED
    quizScreen3.style.display = 'none';
    quizScreen4.style.display = 'block';
  });

  // ✅ YES / NO HANDLING
  document
    .querySelectorAll('#quizScreen4 .next-button')
    .forEach(button => {
      button.addEventListener('click', () => {
        playSound(); // 🔊 ADDED
        
        answer4 = button.dataset.answer;

        const answer1 = document.getElementById('answer1').value;
        const answer2 = document.getElementById('answer2').value;
        const answer3 = document.getElementById('answer3').value;

        alert(
          `Answers:
${answer1}
${answer2}
${answer3}
Trust secret: ${answer4}`
        );
      });
    });

});
