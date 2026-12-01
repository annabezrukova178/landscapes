let check = false;

function verify() {
    const a = parseFloat(document.getElementById("a").value);
    let result;

    if (isNaN(a)) {
        result = "Ошибка: введите число";
        check = false;
    } else if (a < 62) {
        result = a ** 2 + 4 + 5;
        check = true;
    } else {
        result = 1 / (a ** 2) + 4 * a + 5;
        check = true;
    }

    document.getElementById("result").value = result;
}

function send() {
    if (check) {
        document.getElementById("task_form").submit();
    } else {
        alert("Сначала нажмите «Вычислить»");
    }
}

document.getElementById("verify").addEventListener("click", verify);
document.getElementById("send").addEventListener("click", send);
