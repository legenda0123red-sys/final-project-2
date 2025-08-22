 const form = document.getElementById("ticketForm");
    const message = document.getElementById("message");

    function showMessage(text, color = "red") {
      message.textContent = text;
      message.style.color = color;
    }

    function validateEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const movie = document.getElementById("movie").value.trim();
      const quantity = document.getElementById("quantity").value.trim();
      const name = document.getElementById("name").value.trim().toLowerCase();
      const email = document.getElementById("email").value.trim().toLowerCase();

      if (!movie || !quantity || !name || !email) {
        return showMessage("Пожалуйста, заполните все поля.");
      }

      if (!validateEmail(email)) {
        return showMessage("Введите корректный email.");
      }

      const users = JSON.parse(localStorage.getItem("users")) || [];
      const emailExists = users.some(user => user.email === email);

      if (emailExists) {
        return showMessage("Форма с этим email уже была отправлена.", "orange");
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

      console.log("Пользователь успешно добавлен:", newUser);

      form.reset();
      showMessage("Форма успешно отправлена!", "limegreen");

      setTimeout(() => {
        window.location.href = "sas/sas.html"; 
      }, 4000);
    });