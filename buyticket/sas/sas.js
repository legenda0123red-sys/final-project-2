const allowedData = {
  movie: "F1",
  quantity: "9",
  name: "Ronaldo",
  email: "cr7@gmail.com"
};

document.getElementById("ticketForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const movie = document.getElementById("movie").value.trim();
  const quantity = document.getElementById("quantity").value.trim();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();

  const messageDiv = document.getElementById("message");

  if (
    movie === allowedData.movie &&
    quantity === allowedData.quantity &&
    name === allowedData.name &&
    email === allowedData.email
  ) {
    messageDiv.textContent = "✅ Вы прошли проверку!";
    messageDiv.style.color = "#00ff99";
  } else {
    messageDiv.textContent = "❌ Данные не совпадают со списком.";
    messageDiv.style.color = "#ff4444";
  }
});
