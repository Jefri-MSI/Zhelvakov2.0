document.addEventListener("DOMContentLoaded", function () {
    const quizForm = document.getElementById("quizForm");
    const quizResult = document.getElementById("quizResult");

    if (!quizForm || !quizResult) {
        console.error("Не найдена форма quizForm или блок quizResult. Проверь test.html.");
        return;
    }

    function showResult(message) {
        quizResult.textContent = message;
        quizResult.style.display = "block";
        quizResult.style.marginTop = "16px";
        quizResult.style.padding = "12px";
        quizResult.style.border = "1px solid #176b2c";
        quizResult.style.borderRadius = "6px";
        quizResult.style.backgroundColor = "#ffffff";
    }

    quizForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const nameInput = document.getElementById("studentName");
        const answer4Input = document.getElementById("q4");
        const answer1 = quizForm.querySelector('input[name="q1"]:checked');
        const answer3 = quizForm.querySelector('input[name="q3"]:checked');

        if (!nameInput || !answer4Input) {
            showResult("Ошибка: не найдены поля имени или ответа на 4-й вопрос. Проверь test.html.");
            return;
        }

        const name = nameInput.value.trim();
        const answer4 = answer4Input.value
            .normalize("NFKC")
            .trim()
            .replace(/\s+/g, " ")
            .toLowerCase()
            .replace(/ё/g, "е");

        if (!name || !answer1 || !answer3 || !answer4) {
            showResult("Заполни имя, ответь на вопросы 1, 3 и 4, затем нажми «Проверить ответы».");
            return;
        }

        const checkedDevices = Array.from(
            quizForm.querySelectorAll('input[name="q2"]:checked')
        ).map(function (item) {
            return item.value;
        });

        let score = 0;

        // Вопрос 1: правильный ответ — FrontPage.
        if (answer1.value === "b") {
            score++;
        }

        // Вопрос 2: правильные варианты — Веб-разработка и Обеденная перемена.
        const correctDevices = ["keyboard", "mouse"];
        const devicesAreCorrect = checkedDevices.length === correctDevices.length &&
            correctDevices.every(function (device) {
                return checkedDevices.includes(device);
            });

        if (devicesAreCorrect) {
            score++;
        }

        // Вопрос 3: правильный ответ — Никита.
        if (answer3.value === "8") {
            score++;
        }

        // Вопрос 4: принимаются Lada, Лада и Жигули без учёта регистра.
        const acceptedCarAnswers = ["lada", "лада", "жигули"];
        if (acceptedCarAnswers.includes(answer4)) {
            score++;
        }

        let grade;
        if (score === 4) {
            grade = 5;
        } else if (score === 3) {
            grade = 4;
        } else if (score === 2) {
            grade = 3;
        } else {
            grade = 2;
        }

        showResult(name + ", твой результат: " + score + " из 4. Оценка: " + grade + ".");
    });

    quizForm.addEventListener("reset", function () {
        quizResult.textContent = "";
        quizResult.style.display = "none";
    });
});
