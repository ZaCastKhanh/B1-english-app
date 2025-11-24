// Imports removed for file protocol compatibility


class App {
    constructor() {
        this.vocabulary = vocabulary;
        this.progress = getUserProgress();
        this.dailyWords = [];
        this.currentIndex = 0;

        this.speech = new SpeechManager();
        this.avatar = null; // Initialized after DOM load

        this.init();
    }

    init() {
        document.addEventListener('DOMContentLoaded', () => {
            this.avatar = new AvatarManager('avatar-container');
            this.setupNavigation();
            this.updateDashboard();
            this.setupLearning();
            this.setupFlashcards();
            this.setupQuiz();
        });
    }

    setupNavigation() {
        const links = document.querySelectorAll('.nav-links li');
        const sections = document.querySelectorAll('.section');

        links.forEach(link => {
            link.addEventListener('click', () => {
                // Active state
                links.forEach(l => l.classList.remove('active'));
                link.classList.add('active');

                // Show section
                const target = link.dataset.target;
                this.navigateTo(target);
            });
        });
    }

    navigateTo(targetId) {
        const sections = document.querySelectorAll('.section');
        sections.forEach(s => s.classList.remove('active'));
        document.getElementById(targetId).classList.add('active');

        // Update sidebar active state if navigated via code
        const links = document.querySelectorAll('.nav-links li');
        links.forEach(l => {
            if (l.dataset.target === targetId) {
                l.classList.add('active');
            } else {
                l.classList.remove('active');
            }
        });

        if (targetId === 'learn') {
            this.startDailyLesson();
        } else if (targetId === 'flashcards') {
            this.initFlashcards();
        } else if (targetId === 'quiz') {
            this.initQuiz();
        }
    }

    updateDashboard() {
        document.getElementById('streak-display').textContent = this.progress.streak;
        document.getElementById('score-display').textContent = this.progress.score;

        const learnedCount = this.progress.learned.length;
        const total = this.vocabulary.length;
        const percent = (learnedCount / total) * 100;

        document.querySelector('.progress-bar .fill').style.width = `${percent}%`;
        document.querySelector('.progress-summary p').textContent = `${learnedCount}/${total} words learned`;
    }

    // --- Learning Logic ---

    startDailyLesson() {
        // Simple logic: get first 10 unlearned words, or random if all learned
        const learnedIds = new Set(this.progress.learned);
        const unlearned = this.vocabulary.filter(w => !learnedIds.has(w.id));

        if (unlearned.length > 0) {
            this.dailyWords = unlearned.slice(0, 10);
        } else {
            // Review mode if finished
            this.dailyWords = this.vocabulary.sort(() => 0.5 - Math.random()).slice(0, 10);
        }

        this.currentIndex = 0;
        this.showWord(this.currentIndex);
    }

    showWord(index) {
        if (index < 0 || index >= this.dailyWords.length) return;

        const word = this.dailyWords[index];
        document.getElementById('learn-word').textContent = word.word;
        document.getElementById('learn-pronunciation').textContent = word.pronunciation;
        document.getElementById('learn-definition').textContent = word.definition;
        document.getElementById('learn-example').textContent = word.example;
        document.getElementById('current-word-index').textContent = index + 1;

        document.getElementById('feedback-msg').textContent = '';
        document.getElementById('feedback-msg').className = 'feedback';
    }

    setupLearning() {
        document.getElementById('btn-next-word').addEventListener('click', () => {
            if (this.currentIndex < this.dailyWords.length - 1) {
                this.currentIndex++;
                this.showWord(this.currentIndex);
            } else {
                this.avatar.showBubble("Great job! Try the Quiz now.");
            }
        });

        document.getElementById('btn-prev-word').addEventListener('click', () => {
            if (this.currentIndex > 0) {
                this.currentIndex--;
                this.showWord(this.currentIndex);
            }
        });

        document.getElementById('btn-listen').addEventListener('click', () => {
            const word = this.dailyWords[this.currentIndex].word;
            this.avatar.setTalking(true);
            this.speech.speak(word, () => {
                this.avatar.setTalking(false);
            });
        });

        document.getElementById('btn-speak').addEventListener('click', () => {
            const targetWord = this.dailyWords[this.currentIndex].word;
            const feedbackEl = document.getElementById('feedback-msg');

            feedbackEl.textContent = "Listening...";
            feedbackEl.className = 'feedback';

            this.speech.listen((transcript) => {
                const cleanTranscript = transcript.toLowerCase().trim();
                const cleanTarget = targetWord.toLowerCase().trim();

                if (cleanTranscript === cleanTarget) {
                    feedbackEl.textContent = "Correct! 🎉";
                    feedbackEl.classList.add('correct');
                    this.avatar.showBubble("Perfect pronunciation!");

                    // Mark as learned
                    if (!this.progress.learned.includes(this.dailyWords[this.currentIndex].id)) {
                        this.progress.learned.push(this.dailyWords[this.currentIndex].id);
                        this.progress.score += 10;
                        saveUserProgress(this.progress);
                        this.updateDashboard();
                    }

                } else {
                    feedbackEl.textContent = `Heard: "${transcript}". Try again!`;
                    feedbackEl.classList.add('incorrect');
                    this.avatar.showBubble("Close! Try again.");
                }
            }, (error) => {
                feedbackEl.textContent = "Error: " + error;
            });
        });
    }

    // --- Flashcards Logic ---

    setupFlashcards() {
        this.fcIndex = 0;
        this.isFlipped = false;
        const card = document.getElementById('flashcard');

        card.addEventListener('click', () => this.flipCard());
        document.getElementById('fc-flip').addEventListener('click', () => this.flipCard());

        document.getElementById('fc-next').addEventListener('click', (e) => {
            e.stopPropagation();
            this.nextFlashcard();
        });

        document.getElementById('fc-prev').addEventListener('click', (e) => {
            e.stopPropagation();
            this.prevFlashcard();
        });
    }

    initFlashcards() {
        // Use all vocabulary for flashcards
        this.fcIndex = 0;
        this.showFlashcard();
    }

    showFlashcard() {
        const word = this.vocabulary[this.fcIndex];
        document.getElementById('fc-word').textContent = word.word;
        document.getElementById('fc-definition').textContent = word.definition;
        document.getElementById('fc-example').textContent = `"${word.example}"`;

        // Reset flip
        document.getElementById('flashcard').classList.remove('flipped');
        this.isFlipped = false;
    }

    flipCard() {
        document.getElementById('flashcard').classList.toggle('flipped');
        this.isFlipped = !this.isFlipped;
    }

    nextFlashcard() {
        this.fcIndex = (this.fcIndex + 1) % this.vocabulary.length;
        this.showFlashcard();
    }

    prevFlashcard() {
        this.fcIndex = (this.fcIndex - 1 + this.vocabulary.length) % this.vocabulary.length;
        this.showFlashcard();
    }

    // --- Quiz Logic ---

    setupQuiz() {
        this.quizIndex = 0;
        this.quizScore = 0;
        this.quizQuestions = [];
    }

    initQuiz() {
        // Generate 5 random questions
        this.quizQuestions = this.vocabulary
            .sort(() => 0.5 - Math.random())
            .slice(0, 5)
            .map(word => {
                // Create distractors
                const distractors = this.vocabulary
                    .filter(w => w.id !== word.id)
                    .sort(() => 0.5 - Math.random())
                    .slice(0, 3)
                    .map(w => w.definition);

                const options = [...distractors, word.definition].sort(() => 0.5 - Math.random());

                return {
                    word: word.word,
                    correct: word.definition,
                    options: options
                };
            });

        this.quizIndex = 0;
        this.quizScore = 0;
        document.getElementById('quiz-result').classList.add('hidden');
        document.getElementById('quiz-question-area').classList.remove('hidden');
        this.showQuizQuestion();
    }

    showQuizQuestion() {
        if (this.quizIndex >= this.quizQuestions.length) {
            this.showQuizResults();
            return;
        }

        const q = this.quizQuestions[this.quizIndex];
        document.getElementById('quiz-question').textContent = `What is the definition of "${q.word}"?`;

        const optionsContainer = document.getElementById('quiz-options');
        optionsContainer.innerHTML = '';

        q.options.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.textContent = opt;
            btn.onclick = () => this.handleQuizAnswer(btn, opt, q.correct);
            optionsContainer.appendChild(btn);
        });
    }

    handleQuizAnswer(btn, selected, correct) {
        const buttons = document.querySelectorAll('.option-btn');
        buttons.forEach(b => b.disabled = true);

        if (selected === correct) {
            btn.classList.add('correct');
            this.quizScore++;
            this.avatar.showBubble("Correct!");
        } else {
            btn.classList.add('wrong');
            // Highlight correct one
            buttons.forEach(b => {
                if (b.textContent === correct) b.classList.add('correct');
            });
            this.avatar.showBubble("Oops! Not quite.");
        }

        setTimeout(() => {
            this.quizIndex++;
            this.showQuizQuestion();
        }, 1500);
    }

    showQuizResults() {
        document.getElementById('quiz-question-area').classList.add('hidden');
        const resDiv = document.getElementById('quiz-result');
        resDiv.classList.remove('hidden');
        document.getElementById('quiz-score').textContent = this.quizScore;

        // Update progress
        this.progress.score += this.quizScore * 5;
        saveUserProgress(this.progress);
        this.updateDashboard();
    }

    resetQuiz() {
        this.initQuiz();
    }
}

// Start App
window.app = new App();
