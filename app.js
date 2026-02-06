function checkAnswers() {
    const correct = {
        q1: 'a',
        q2: 'c',
        q3: 'b',
        q4: 'a',
        q5: 'c',
        q6: 'c',
        q7: 'c',
        q8: 'b',
        q9: 'c',
        q10:'a'
    };

    const questions = document.querySelectorAll(".question");

    questions.forEach((q, index) => {
        let qName = "q" + (index + 1);
        let answer = document.querySelector(input[name="${qName}"](checked));

        if (answer) {
            if (answer.value === correct[qName]) {
                q.classList.add("correct");
                q.classList.remove("wrong");
            } else {
                q.classList.add("wrong");
                q.classList.remove("correct");
            }
        } else {
            q.classList.add("wrong");
        }
    });
}