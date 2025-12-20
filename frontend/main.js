const uploadBtn = document.getElementById('uploadBtn');
const fileInput = document.getElementById('fileInput');
const flashcardsDiv = document.getElementById('flashcards');
const quizDiv = document.getElementById('quiz');
const studyGuideDiv = document.getElementById('studyGuide');
const downloadBtn = document.getElementById('downloadBtn');

let lastData = null;

// Toggle flashcard front/back
function createFlashcard(flashcard) {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `<b>${flashcard.question}</b><p>${flashcard.answer}</p>`;
    card.addEventListener('click', () => {
        if (card.querySelector('b').style.display !== 'none') {
            card.querySelector('b').style.display = 'none';
            card.querySelector('p').style.display = 'block';
        } else {
            card.querySelector('b').style.display = 'block';
            card.querySelector('p').style.display = 'none';
        }
    });
    card.querySelector('p').style.display = 'none'; // start showing question
    return card;
}

uploadBtn.addEventListener('click', () => {
    const file = fileInput.files[0];
    if (!file) return alert('Select a file first');

    // Dummy AI-generated data
    const data = {
        flashcards: [
            { question: "What is AI?", answer: "Artificial Intelligence" },
            { question: "What is ML?", answer: "Machine Learning" }
        ],
        quiz: [
            { question: "What does AI stand for?", choices: ["Artificial Intelligence", "Auto Input"], answer: "Artificial Intelligence" },
            { question: "What does ML stand for?", choices: ["Machine Learning", "Manual Logic"], answer: "Machine Learning" }
        ],
        study_guide: "This is a short summary of the uploaded text. It covers AI and ML basics."
    };
    lastData = data;

    // Display flashcards
    flashcardsDiv.innerHTML = '';
    data.flashcards.forEach(f => flashcardsDiv.appendChild(createFlashcard(f)));

    // Display quiz
    quizDiv.innerHTML = '';
    data.quiz.forEach(q => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `<b>${q.question}</b><p>Choices: ${q.choices.join(', ')}<br><i>Answer: ${q.answer}</i></p>`;
        quizDiv.appendChild(card);
    });

    // Display study guide
    studyGuideDiv.textContent = data.study_guide;
});

downloadBtn.addEventListener('click', () => {
    if (!lastData) return alert('No data to download');

    const content = `
Flashcards:
${lastData.flashcards.map(f => f.question + ' - ' + f.answer).join('\n')}

Quiz:
${lastData.quiz.map(q => q.question + ' - ' + q.answer + ' (Choices: ' + q.choices.join(', ') + ')').join('\n')}

Study Guide:
${lastData.study_guide}
`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'study_bugg_output.txt';
    a.click();
    window.URL.revokeObjectURL(url);
});
