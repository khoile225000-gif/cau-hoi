document.addEventListener('DOMContentLoaded', function() {
    const questionsContainer = document.querySelector('.container');
    let userAnswers = [];
    let lastSelectedAnswer = null;

    questionsContainer.addEventListener('click', function(event) {
        const clickedElement = event.target;

        if (clickedElement.classList.contains('answer-btn')) {
            const currentQuestion = clickedElement.closest('.question-section');
            const allAnswerButtons = currentQuestion.querySelectorAll('.answer-btn');
            const feedbackText = currentQuestion.querySelector('.feedback-text');
            const nextButton = currentQuestion.querySelector('.next-btn');
            const isCorrect = clickedElement.dataset.correct === 'true';

            allAnswerButtons.forEach(btn => {
                btn.disabled = true;
            });

            lastSelectedAnswer = clickedElement.dataset.answer;

            if (isCorrect) {
                clickedElement.style.backgroundColor = 'green';
                feedbackText.textContent = 'Chính xác!';
                feedbackText.style.color = 'green';
            } else {
                clickedElement.style.backgroundColor = 'red';
                feedbackText.textContent = 'Sai rồi!';
                feedbackText.style.color = 'red';
            }

            nextButton.style.display = 'block';
        }

        if (clickedElement.classList.contains('next-btn')) {
            const currentQuestion = clickedElement.closest('.question-section');
            const nextQuestionId = clickedElement.dataset.nextQuestion;
            
            const noteInput = currentQuestion.querySelector('textarea');
            if (noteInput) {
                userAnswers.push(noteInput.value);
            } else {
                userAnswers.push(lastSelectedAnswer);
            }

            currentQuestion.style.display = 'none';
            const nextQuestion = document.getElementById(nextQuestionId);
            
            if (nextQuestion) {
                nextQuestion.style.display = 'block';
            }

            if (nextQuestionId === 'results') {
                displayResults();
            }
        }
    });

    function displayResults() {
        const answersList = document.getElementById('answers-list');
        answersList.innerHTML = '';
        
        userAnswers.forEach((answer, index) => {
            const li = document.createElement('li');
            li.textContent = `Câu trả lời ${index + 1}: ${answer}`;
            answersList.appendChild(li);
        });
    }
});