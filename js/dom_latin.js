const letters = {
    "а": "a", "б": "b", "в": "v", "г": "g", "д": "d", "е": "e", "ё": "e",
    "ж": "zh", "з": "z", "и": "i", "й": "i", "к": "k", "л": "l", "м": "m",
    "н": "n", "о": "o", "п": "p", "р": "r", "с": "s", "т": "t", "у": "u",
    "ф": "f", "х": "kh", "ц": "ts", "ч": "ch", "ш": "sh", "щ": "shch",
    "ъ": "ie", "ы": "y", "ь": "", "э": "e", "ю": "iu", "я": "ia"
};

function toLatin(text) {
    let result = "";
    for (const ch of text.toLowerCase()) {
        result += letters[ch];
    }
    return result.charAt(0).toUpperCase() + result.slice(1);
}

function toRoman(num) {
    const values = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1];
    const symbols = ["M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I"];
    let result = "";
    for (let i = 0; i < values.length; i++) {
        while (num >= values[i]) {
            result += symbols[i];
            num -= values[i];
        }
    }
    return result;
}

function changeToLatin() {
    const surname = document.getElementById("surname");
    const firstName = document.getElementById("first_name");
    const birthDate = document.getElementById("birth_date");

    const parts = birthDate.innerText.split(".");

    surname.innerText = toLatin(surname.innerText);
    firstName.innerText = toLatin(firstName.innerText);
    birthDate.innerText = parts[0] + "." + parts[1] + "." + toRoman(parseInt(parts[2]));
}

document.getElementById("latin_btn").addEventListener("click", changeToLatin, { once: true });
