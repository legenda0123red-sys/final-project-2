const tic = document.getElementById("ticketForm");
const message = document.getElementById("message");

function showMessage(text, color = "red") {
    message.textContent = text;
    message.style.color = color;
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

tic.addEventListener("submit", (e) => {
    e.preventDefault();

    const movie = document.getElementById("movie").value.trim();
    const quantity = document.getElementById("quantity").value.trim();
    const name = document.getElementById("name").value.trim().toLowerCase();
    const email = document.getElementById("email").value;

    if (!movie || !quantity || !name || !email) {
        return showMessage("Заполните все поля");
    }

    if (!validateEmail(email)) {
        return showMessage("Введите корректный email");
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const emailExists = users.some(user => user.email === email);
    if (emailExists) {
        return showMessage("Email уже зарегистрирован", "green");
    }

    const newUser = {
        id: Date.now(),
        movie,
        quantity,
        name,
        email
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    // ✅ Выводим данные в консоль
    console.log("Пользователь успешно добавлен:");
    console.log(newUser);

    tic.reset(); // исправлено: form -> tic
    showMessage("Форма отправлена", "green");
});
