// ========================================
// WEB TECHNOLOGIES QUIZ
// ========================================

(() => {

    const form = document.getElementById("quizForm");

    if (!form) {
        return;
    }


    // Correct answers

    const answers = {
        q1: "a",
        q2: "b",
        q3: "b",
        q4: "c",
        q5: "b",
        q6: "b",
        q7: "a",
        q8: "a",
        q9: "a",
        q10: "a",
        q11: "b",
        q12: "b"
    };


    // DOM elements

    const progress = document.getElementById("quizProgress");

    const progressText =
        document.getElementById("quizProgressText");

    const result = document.getElementById("quizResult");

    const scoreDisplay = document.getElementById("quizScore");

    const message = document.getElementById("quizMessage");

    const breakdown = document.getElementById("quizBreakdown");

    const total = Object.keys(answers).length;


    // Update quiz progress

    function updateProgress() {

        const answered = form.querySelectorAll(
            'input[type="radio"]:checked'
        ).length;

        progress.value = answered;

        progressText.textContent =
            `${answered} of ${total} answered`;

    }


    // Clear previous answer feedback

    function clearFeedback() {

        form.querySelectorAll(".quiz-option").forEach(option => {

            option.classList.remove("correct", "incorrect");

        });

        result.hidden = true;

    }


    // Check answers

    function checkAnswers(event) {

        event.preventDefault();

        clearFeedback();

        let score = 0;
        let incorrect = 0;
        let unanswered = 0;

        Object.entries(answers).forEach(([question, answer]) => {

            const selected = form.querySelector(
                `input[name="${question}"]:checked`
            );

            const correct = form.querySelector(
                `input[name="${question}"][value="${answer}"]`
            );

            // Highlight the correct answer

            correct.closest(".quiz-option")
                .classList.add("correct");


            // Check the selected answer

            if (!selected) {

                unanswered++;

            } else if (selected.value === answer) {

                score++;

            } else {

                incorrect++;

                selected.closest(".quiz-option")
                    .classList.add("incorrect");

            }

        });


        // Display score

        scoreDisplay.textContent = `${score} / ${total}`;


        // Display feedback

        if (score === total) {

            message.textContent =
                "Perfect score! HTML officially fears you.";

        } else if (score >= 9) {

            message.textContent =
                "Excellent work! Your web fundamentals are strong.";

        } else if (score >= 6) {

            message.textContent =
                "Good effort! A little revision and you're there.";

        } else {

            message.textContent =
                "Time for another coffee and a little more practice.";

        }


        // Display result breakdown

        breakdown.textContent =
            `${score} correct · ${incorrect} incorrect · ` +
            `${unanswered} unanswered`;

        result.hidden = false;

        result.focus({ preventScroll: true });

        result.scrollIntoView({
            behavior: window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches ? "auto" : "smooth",
            block: "center"
        });

    }


    // Update progress when selecting an answer

    form.addEventListener("change", () => {

        clearFeedback();

        updateProgress();

    });


    // Submit quiz

    form.addEventListener("submit", checkAnswers);


    // Reset quiz

    form.addEventListener("reset", () => {

        clearFeedback();

        progress.value = 0;

        progressText.textContent =
            `0 of ${total} answered`;

        scoreDisplay.textContent = `0 / ${total}`;

        message.textContent = "";

        breakdown.textContent = "";

    });


    // Initial progress

    updateProgress();

})();