
document.addEventListener("DOMContentLoaded", function () {

    var form = document.getElementById("quizForm");
    var result = document.getElementById("quizResult");

    form.onsubmit = function (event) {
        event.preventDefault();

        var name = document.getElementById("studentName").value;
        var q1 = document.querySelector('input[name="q1"]:checked');
        var q2 = document.querySelectorAll('input[name="q2"]:checked');
        var q3 = document.querySelector('input[name="q3"]:checked');
        var q4 = document.getElementById("q4").value.toLowerCase().trim();

        if (name == "" || q1 == null || q3 == null || q4 == "") {
            result.innerHTML = "Заполни все ответы!";
            return;
        }

        var score = 0;

        if (q1.value == "b") {
            score++;
        }

        var keyboard = false;
        var mouse = false;

        for (var i = 0; i < q2.length; i++) {
            if (q2[i].value == "keyboard") keyboard = true;
            if (q2[i].value == "mouse") mouse = true;
        }

        if (keyboard && mouse && q2.length == 2) {
            score++;
        }

        if (q3.value == "8") {
            score++;
        }

        if (q4 == "lada" || q4 == "лада" || q4 == "жигули") {
            score++;
        }

        var grade = 2;

        if (score == 2) grade = 3;
        if (score == 3) grade = 4;
        if (score == 4) grade = 5;

        result.style.display = "block";
        result.innerHTML = name + ", твой результат: " + score + " из 4. Оценка: " + grade;
    };

    form.onreset = function () {
        result.innerHTML = "";
        result.style.display = "none";
    };

});
